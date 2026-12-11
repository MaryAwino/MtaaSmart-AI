# Business logic for managing complaint assignments

from django.db import transaction
from django.core.exceptions import ValidationError

from .models import Assignment
from complaints.models import Complaint
from complaints.services import change_complaint_status
# Import the reusable service for creating user notifications.
from notifications.services import create_notification

# Maps each complaint category to its responsible department type
CATEGORY_DEPARTMENT_MAPPING = {
    Complaint.Category.ROADS: 'ROADS',
    Complaint.Category.WASTE: 'WASTE',
    Complaint.Category.WATER: 'WATER',
    Complaint.Category.DRAINAGE: 'DRAINAGE',
    Complaint.Category.HEALTH: 'HEALTH',
    Complaint.Category.LIGHTING: 'LIGHTING',
    Complaint.Category.ENVIRONMENT: 'ENVIRONMENT',
    Complaint.Category.OTHER: 'OTHER',
}

# Handles assigning a complaint to a department and field staff member
def create_assignment(
    complaint_id,
    department,
    assigned_to,
    assigned_by,
    due_date=None,
    notes=''
):
    """
    Creates a new assignment and updates the complaint.
    """

    # Ensure all assignment operations succeed or fail together
    with transaction.atomic():
        # Retrieve the complaint and lock it during assignment
        complaint = Complaint.objects.select_for_update().get(
            id=complaint_id
        )

        # Only administrators are allowed to assign complaints
        if not assigned_by.is_authenticated or assigned_by.role != 'ADMIN':
            raise PermissionError(
                'Only administrators can assign complaints.'
            )

        # Only authenticated field staff can receive assignments
        if not assigned_to.is_authenticated or assigned_to.role != 'FIELD_STAFF':
            raise PermissionError(
                'Assignments can only be given to authenticated field staff.'
            )

        # Only complaints under administrative review can be assigned
        if complaint.status != Complaint.Status.UNDER_REVIEW:
            raise ValidationError(
                'Only complaints under review can be assigned.'
            )

        # Prevent assignments to inactive departments
        if not department.is_active:
            raise ValidationError(
                'Cannot assign a complaint to an inactive department.'
            )

        # Check whether the department matches the complaint category
        expected_department_type = CATEGORY_DEPARTMENT_MAPPING.get(
            complaint.category
        )

        if department.department_type != expected_department_type:
            raise ValidationError(
                f'Complaint category {complaint.category} must be assigned '
                f'to a {expected_department_type} department.'
            )

        # Prepare the new assignment using the supplied information
        assignment = Assignment(
            complaint=complaint,
            department=department,
            assigned_to=assigned_to,
            assigned_by=assigned_by,
            due_date=due_date,
            notes=notes
        )

        # Validate all assignment fields and business rules
        assignment.full_clean()

        # Save the validated assignment to PostgreSQL
        assignment.save()

        # Notify the field staff member that a complaint has been assigned to them.
        create_notification(
            recipient=assigned_to,
            complaint=complaint,
            title='New Complaint Assignment',
            message=(
                f'You have been assigned the complaint '
                f'"{complaint.title}" under {department.name}.'
            ),
            notification_type='COMPLAINT_ASSIGNED'
        )

        # Update the complaint with its assigned department
        complaint.department = department
        complaint.save(update_fields=['department', 'updated_at'])

        # Update the complaint status and record the change
        change_complaint_status(
            complaint_id=complaint.id,
            new_status=Complaint.Status.ASSIGNED,
            changed_by=assigned_by,
            note=f'Complaint assigned to {assigned_to.username} '
                 f'under {department.name}.'
        )

    # Return the successfully created assignment
    return assignment

