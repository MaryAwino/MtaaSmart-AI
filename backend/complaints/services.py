# Business logic for managing community complaints
# This module controls complaint operations beyond simple database storage.

# Record errors that occur during complaint processing.
import logging

# Create a logger for this module.
logger = logging.getLogger(__name__)

# Manage database transactions.
from django.db import transaction

# Import the complaint models.
from .models import Complaint, ComplaintStatusHistory

# Import the custom User model to identify administrators.
from django.contrib.auth import get_user_model

# Get the active custom user model.
User = get_user_model()

# Import the notification creation service.
from notifications.services import create_notification

# Import the AI complaint analysis service.
from .ai.analysis_service import analyse_complaint

# Import the AI image recognition service.
from .ai.image_recognition import recognise_complaint_image

# Import the AI duplicate complaint detection service.
from .ai.duplicate_detection import detect_duplicate_complaints

# Convert AI confidence values into database-compatible decimals.
from decimal import Decimal

# Defines the allowed status transitions for a complaint
ALLOWED_TRANSITIONS = {
    Complaint.Status.SUBMITTED: [
        Complaint.Status.UNDER_REVIEW,
        Complaint.Status.REJECTED,
    ],

    Complaint.Status.UNDER_REVIEW: [
        Complaint.Status.ASSIGNED,
        Complaint.Status.REJECTED,
    ],

    Complaint.Status.ASSIGNED: [
        Complaint.Status.IN_PROGRESS,
    ],

    Complaint.Status.IN_PROGRESS: [
        Complaint.Status.RESOLVED,
    ],

    Complaint.Status.RESOLVED: [
        Complaint.Status.CLOSED,
        Complaint.Status.REOPENED,
    ],

    Complaint.Status.CLOSED: [
        Complaint.Status.REOPENED,
    ],

    Complaint.Status.REJECTED: [
        Complaint.Status.REOPENED,
    ],

    Complaint.Status.REOPENED: [
        Complaint.Status.UNDER_REVIEW,
        Complaint.Status.REJECTED,
    ],

}

def is_transition_allowed(current_status, new_status):
    """
    Checks whether a status transition is allowed by the workflow.
    """
    allowed_statuses = ALLOWED_TRANSITIONS.get(current_status, [])
    return new_status in allowed_statuses

def change_complaint_status(complaint_id, new_status, changed_by, note=''):
    """
    Changes a complaint's status and records the change in its history.
    """

    with transaction.atomic():

        # Retrieve the complaint and lock it during this operation
        complaint = Complaint.objects.select_for_update().get(
            id=complaint_id
        )

        # Remember the complaint's current status
        previous_status = complaint.status

        # Check whether the user is authorised to make this change
        if not can_user_change_status(
            changed_by,
            complaint,
            previous_status,
            new_status
     ):
            raise PermissionError(
                f"User {changed_by.username} is not authorised "
                f"to change the complaint status."
            )

        # Check whether the requested transition is permitted
        if not is_transition_allowed(previous_status, new_status):
            raise ValueError(
                f"Cannot change status from {previous_status} to {new_status}."
            )

        # Update the complaint's current status
        complaint.status = new_status
        complaint.save(update_fields=['status', 'updated_at'])

        # Record the status change for auditing
        ComplaintStatusHistory.objects.create(
            complaint=complaint,
            previous_status=previous_status,
            new_status=new_status,
            changed_by=changed_by,
            note=note
        )

        # Map complaint statuses to their corresponding notification types.
        # Map each complaint status to the notification type that should
        # be sent when the complaint changes to that status.
        # This allows us to select the correct notification automatically
        # without writing a separate notification rule for every status.
        notification_mapping = {
            Complaint.Status.UNDER_REVIEW: 'COMPLAINT_REVIEWED',
            Complaint.Status.ASSIGNED: 'COMPLAINT_ASSIGNED',
            Complaint.Status.IN_PROGRESS: 'WORK_STARTED',
            Complaint.Status.RESOLVED: 'COMPLAINT_RESOLVED',
            Complaint.Status.CLOSED: 'COMPLAINT_CLOSED',
            Complaint.Status.REJECTED: 'COMPLAINT_REJECTED',
            Complaint.Status.REOPENED: 'COMPLAINT_REOPENED',

        }

        # Look up the notification type associated with the new complaint status.
        notification_type = notification_mapping.get(new_status)

        # Create a notification only when the new status has a mapped notification type.
        if notification_type:

            # Notify the citizen who originally submitted the complaint.
            create_notification(
                recipient=complaint.reported_by,
                complaint=complaint,
                title='Complaint Status Update',
                message=(
                    f'Your complaint "{complaint.title}" '
                    f'has been updated to {complaint.get_status_display()}.'
                ),
                notification_type=notification_type
            )

                        # Identify complaint updates that require administrator attention.
            administrator_notification_statuses = [
                Complaint.Status.IN_PROGRESS,
                Complaint.Status.RESOLVED,
                Complaint.Status.REJECTED,
                Complaint.Status.REOPENED,
            ]

            # Notify administrators when important work-related updates occur.
            if new_status in administrator_notification_statuses:

                # Retrieve all active administrator accounts.
                administrators = User.objects.filter(
                    role=User.Role.ADMIN,
                    is_active=True
                )

                # Send the update to every active administrator.
                for administrator in administrators:
                    create_notification(
                        recipient=administrator,
                        complaint=complaint,
                        title='Complaint Requires Attention',
                        message=(
                            f'Complaint "{complaint.title}" '
                            f'has been updated to '
                            f'{complaint.get_status_display()} '
                            f'by {changed_by.username}.'
                        ),
                        notification_type=notification_type
                    )
            

        # Complete active assignments when the complaint is closed
        if new_status == Complaint.Status.CLOSED:

            # Import here to avoid a circular import between the apps
            from assignments.models import Assignment

            active_assignments = Assignment.objects.filter(
                complaint=complaint,
                status=Assignment.Status.ACTIVE
            )

            for assignment in active_assignments:
                assignment.status = Assignment.Status.COMPLETED
                assignment.save(update_fields=['status', 'updated_at'])

                        # Cancel active assignments when a complaint is reopened.
        if new_status == Complaint.Status.REOPENED:

            # Import here to avoid circular imports between applications.
            from assignments.models import Assignment

            active_assignments = Assignment.objects.filter(
                complaint=complaint,
                status=Assignment.Status.ACTIVE
            )

            for assignment in active_assignments:
                assignment.status = Assignment.Status.CANCELLED
                assignment.save(update_fields=['status', 'updated_at'])

    return complaint

# Checks whether a user has permission to change a complaint's status
def can_user_change_status(user, complaint, current_status, new_status):

    # Administrators can perform any transition allowed by the workflow
    if user.role == 'ADMIN':
        return is_transition_allowed(current_status, new_status)

    # Field staff can only move complaints through work-related stages
    if user.role == 'FIELD_STAFF':

        field_staff_transitions = {
            Complaint.Status.ASSIGNED: [
                Complaint.Status.IN_PROGRESS,
            ],

            Complaint.Status.IN_PROGRESS: [
                Complaint.Status.RESOLVED,
            ],
        }

        allowed_statuses = field_staff_transitions.get(
            current_status, []
        )

        # Check whether the requested transition is permitted
        if new_status not in allowed_statuses:
            return False

        # Check whether this field staff member owns an active assignment
        from assignments.models import Assignment

        has_active_assignment = Assignment.objects.filter(
            complaint=complaint,
            assigned_to=user,
            status=Assignment.Status.ACTIVE
        ).exists()

        return has_active_assignment

    # Citizens and any other roles cannot change complaint statuses
    return False

# Handles the submission of a new community complaint
def submit_complaint(
    title,
    description,
    category,
    location,
    reported_by,
    image=None,
    latitude=None,
    longitude=None
):
    """
    Creates a complaint and records its initial SUBMITTED status.
    """

    with transaction.atomic():

        
        # Set default values in case AI analysis is unavailable.
        ai_category = ''
        ai_confidence = None
        ai_department = None
        ai_notes = 'AI analysis is currently unavailable.'

        # Set default values for image-based AI analysis.
        ai_image_category = ''
        ai_image_confidence = None
        ai_image_notes = 'Image analysis is currently unavailable.'

        # Store additional information about the image prediction.
        ai_image_top_categories = []
        ai_image_score_margin = None
        ai_image_is_uncertain = False


        try:
            # Analyse the complaint using the machine-learning model.
            ai_result = analyse_complaint(
                title=title,
                description=description
            )

            # Extract the AI prediction results.
            ai_category = ai_result["category"]
            ai_confidence = Decimal(
                str(ai_result["confidence"])
            )
            ai_department = ai_result["department"]

            # Record an explanation of the AI prediction.
            ai_notes = (
                f"AI predicted {ai_category} "
                f"with {ai_confidence:.2%} confidence."
            )

        except Exception:
            # Record the AI failure for troubleshooting.
            logger.exception(
                "AI analysis failed while submitting complaint."
            )

            # Allow complaint submission to continue.
            # The complaint will retain empty AI recommendation fields.
            pass

        # Prepare default duplicate detection results.
        duplicate_result = {
            "is_possible_duplicate": False,
            "matches": [],
            "message": "Duplicate detection is unavailable."
        }

        try:
            # Compare this complaint with recent complaints in the database.
            duplicate_result = detect_duplicate_complaints(
                title=title,
                description=description,
                category=category,
                latitude=latitude,
                longitude=longitude
            )

        except Exception:
            # Record errors without preventing complaint submission.
            logger.exception(
                "Duplicate detection failed during complaint submission."
            )

        # Create the complaint while preserving the citizen's category.
        complaint = Complaint(
            title=title,
            description=description,
            category=category,
            location=location,
            reported_by=reported_by,
            image=image,
            latitude=latitude,
            longitude=longitude,

            # Store AI recommendations separately.
            ai_suggested_category=ai_category,
            ai_confidence=ai_confidence,
            ai_suggested_department=ai_department,
            ai_analysis_notes=ai_notes,
            # Store image-based AI recommendations separately.
            ai_image_category=ai_image_category,
            ai_image_confidence=ai_image_confidence,
            ai_image_analysis_notes=ai_image_notes
        )

        # Validate all complaint fields before saving
        complaint.full_clean()

        # Save the complaint to PostgreSQL
        complaint.save()

        # Analyse the uploaded photograph if one was provided.
        if complaint.image:
            try:
                # Run image recognition on the saved photograph.
                image_result = recognise_complaint_image(
                    complaint.image.path
                )

                # Extract the predicted category and similarity score.
                ai_image_category = image_result["category"]
                ai_image_confidence = Decimal(
                    str(image_result["confidence"])
                )

                                # Extract the three highest-scoring category predictions.
                ai_image_top_categories = image_result.get(
                    "top_categories", []
                )

                # Extract the difference between the two highest scores.
                ai_image_score_margin = image_result.get(
                    "score_margin"
                )

                # Determine whether the prediction is uncertain.
                ai_image_is_uncertain = image_result.get(
                    "is_uncertain", False
                )

                                # Format the top category predictions for display.
                top_categories_note = ", ".join(
                    f"{item['category']} ({item['score']:.2%})"
                    for item in ai_image_top_categories
                )

                # Explain whether the AI prediction is uncertain.
                if ai_image_is_uncertain:
                    uncertainty_note = (
                        " The prediction is uncertain because the "
                        "two highest category scores are close. "
                        "Please review the suggested category."
                    )
                else:
                    uncertainty_note = (
                        " The prediction has a clear leading category "
                        "based on the current comparison."
                    )

                # Build a detailed explanation of the image analysis.
                ai_image_notes = (
                    f"CLIP image analysis suggests {ai_image_category} "
                    f"with a relative similarity score of "
                    f"{ai_image_confidence:.2%}."
                )

                # Include the top predictions when available.
                if top_categories_note:
                    ai_image_notes += (
                        f" Top category predictions: "
                        f"{top_categories_note}."
                    )

                # Include the uncertainty explanation.
                ai_image_notes += uncertainty_note

                # Store the image AI results on the complaint.
                complaint.ai_image_category = ai_image_category
                complaint.ai_image_confidence = ai_image_confidence
                complaint.ai_image_analysis_notes = ai_image_notes

                # Update only the image AI fields in the database.
                complaint.save(update_fields=[
                    "ai_image_category",
                    "ai_image_confidence",
                    "ai_image_analysis_notes"
                ])

            except Exception:
                # Record image analysis errors without losing the complaint.
                logger.exception(
                    "AI image analysis failed while submitting complaint."
                )

        # Record the initial submission in the status history
        ComplaintStatusHistory.objects.create(
            complaint=complaint,
            previous_status='',
            new_status=Complaint.Status.SUBMITTED,
            changed_by=reported_by,
            note='Complaint submitted.'
        )

        # Notify the citizen that their complaint was submitted.
        create_notification(
            recipient=reported_by,
            complaint=complaint,
            title='Complaint Submitted Successfully',
            message=(
                f'Your complaint "{complaint.title}" '
                'has been submitted successfully and is awaiting review.'
            ),
            notification_type='COMPLAINT_SUBMITTED'
        )

        # Retrieve all active administrator accounts.
        administrators = User.objects.filter(
            role=User.Role.ADMIN,
            is_active=True
        )

        # Notify every administrator about the newly submitted complaint.
        for administrator in administrators:
            create_notification(
                recipient=administrator,
                complaint=complaint,
                title='New Community Complaint',
                message=(
                    f'A new complaint titled "{complaint.title}" '
                    f'has been submitted by {reported_by.username} '
                    'and is awaiting review.'
                ),
                notification_type='COMPLAINT_SUBMITTED'
            )

        # Attach duplicate analysis results for the API response.
        complaint.duplicate_analysis = duplicate_result

    return complaint