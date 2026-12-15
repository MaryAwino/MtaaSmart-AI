from rest_framework.test import APIClient
from django.urls import reverse

from django.test import TestCase
from django.core.files.uploadedfile import SimpleUploadedFile
from decimal import Decimal
from unittest.mock import patch

from accounts.models import User
from complaints.models import Complaint, ComplaintStatusHistory
from complaints.services import (
    submit_complaint,
    change_complaint_status
)

# Import hotspot analysis functions for automated testing.
from complaints.hotspot_services.hotspot_detection import (
    calculate_distance_km,
    detect_geographical_hotspots,
    detect_recurring_locations,
    analyse_community_hotspots,
    find_nearby_unresolved_complaints,
)

from assignments.models import Assignment
from departments.models import Department
from notifications.models import Notification
from io import BytesIO
from PIL import Image
import torch


class SubmitComplaintTests(TestCase):
    """
    Tests the complaint submission process,
    including complaint creation, status history,
    and citizen notifications.
    """

    def setUp(self):
        # Create a citizen who will submit the complaint.
        self.citizen = User.objects.create_user(
            username='test_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        # Define reusable complaint information.
        self.complaint_data = {
            'title': 'Broken public water tap',
            'description': 'The public water tap is leaking.',
            'category': Complaint.Category.WATER,
            'location': 'Nairobi',
            'reported_by': self.citizen
        }


    def create_test_image(self):
        """
        Creates a small valid PNG image for image-analysis tests.
        This avoids needing an actual photograph or loading CLIP.
        """
        image_buffer = BytesIO()

        # Create a small RGB image.
        Image.new("RGB", (10, 10), color="green").save(
            image_buffer,
            format="PNG"
        )

        # Return the image as a Django uploaded file.
        return SimpleUploadedFile(
            "test_vegetation.png",
            image_buffer.getvalue(),
            content_type="image/png"
        )

    @patch('complaints.services.recognise_complaint_image')
    def test_submit_complaint_saves_image_ai_analysis(
        self,
        mock_image_recognition
    ):
        """
        Verify that image AI predictions are saved when
        a citizen submits a complaint with a photograph.
        """

        # Mock the image recognition result.
        mock_image_recognition.return_value ={
    "category": "ENVIRONMENT",
    "confidence": 0.82,
    "top_categories": [
        {"category": "ENVIRONMENT", "score": 0.82},
        {"category": "WASTE", "score": 0.10},
        {"category": "ROADS", "score": 0.04}
    ],
    "score_margin": 0.02,
    "is_uncertain": True
}


        # Prepare complaint data with a valid image.
        complaint_data = self.complaint_data.copy()
        complaint_data["image"] = self.create_test_image()

        # Submit the complaint.
        complaint = submit_complaint(**complaint_data)

        # Verify that image recognition was called.
        mock_image_recognition.assert_called_once()

        # Verify that the predicted category was saved.
        self.assertEqual(
            complaint.ai_image_category,
            "ENVIRONMENT"
        )

        # Verify that the similarity score was saved.
        self.assertEqual(
            complaint.ai_image_confidence,
            Decimal("0.82")
        )

        # Verify that the explanation was saved.
        self.assertIn(
            "relative similarity score of 82.00%",
            complaint.ai_image_analysis_notes
        )


        # Confirm that the image analysis explanation includes
        # the top category predictions.
        self.assertIn(
            "Top category predictions:",
            complaint.ai_image_analysis_notes
        )

        # Confirm that uncertain image predictions include a warning.
        self.assertIn(
            "The prediction is uncertain",
            complaint.ai_image_analysis_notes
        )

    @patch('complaints.services.recognise_complaint_image')
    def test_submit_complaint_succeeds_when_image_analysis_fails(
        self,
        mock_image_recognition
    ):
        """
        Verify that complaint submission continues even when
        the image recognition service fails.
        """

        # Simulate an image recognition failure.
        mock_image_recognition.side_effect = Exception(
            'Image recognition service unavailable.'
        )

        # Prepare complaint data with a valid image.
        complaint_data = self.complaint_data.copy()
        complaint_data["image"] = self.create_test_image()

        # Submit the complaint.
        complaint = submit_complaint(**complaint_data)

        # Confirm that the complaint was still saved.
        self.assertIsNotNone(complaint.id)

        # Confirm that the citizen's selected category is preserved.
        self.assertEqual(
            complaint.category,
            Complaint.Category.WATER
        )

        # Confirm that image AI results were not saved.
        self.assertFalse(complaint.ai_image_category)
        self.assertIsNone(complaint.ai_image_confidence)

        # Confirm that image recognition was attempted.
        mock_image_recognition.assert_called_once()

    @patch('complaints.services.recognise_complaint_image')
    def test_submit_complaint_without_image_skips_image_analysis(
        self,
        mock_image_recognition
    ):
        """
        Verify that image recognition is skipped when
        a citizen submits a complaint without an image.
        """

        # Submit a complaint without an image.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the complaint was successfully saved.
        self.assertIsNotNone(complaint.id)

        # Confirm that image recognition was not called.
        mock_image_recognition.assert_not_called()

        # Confirm that image AI results remain empty.
        self.assertFalse(complaint.ai_image_category)
        self.assertIsNone(complaint.ai_image_confidence)

    def test_submit_complaint_creates_complaint_successfully(self):
        # Submit a new complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the complaint was saved.
        self.assertIsNotNone(complaint.id)

        # Confirm that it exists in the database.
        self.assertTrue(
            Complaint.objects.filter(id=complaint.id).exists()
        )

        # Confirm the correct citizen submitted it.
        self.assertEqual(complaint.reported_by, self.citizen)

        # Confirm its initial status.
        self.assertEqual(
            complaint.status,
            Complaint.Status.SUBMITTED
        )

    def test_submit_complaint_creates_initial_status_history(self):
        # Submit a new complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve its initial status history record.
        history = ComplaintStatusHistory.objects.get(
            complaint=complaint
        )

        # Confirm the initial status information.
        self.assertEqual(history.previous_status, '')
        self.assertEqual(
            history.new_status,
            Complaint.Status.SUBMITTED
        )
        self.assertEqual(history.changed_by, self.citizen)
        self.assertEqual(history.note, 'Complaint submitted.')

    def test_submit_complaint_creates_notification(self):
        # Submit a new complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the notification created for the citizen.
        notification = Notification.objects.get(
            complaint=complaint
        )

        # Confirm the notification belongs to the citizen.
        self.assertEqual(
            notification.recipient,
            self.citizen
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'Complaint Submitted Successfully'
        )

        # Confirm the notification type.
        self.assertEqual(
            notification.notification_type,
            'COMPLAINT_SUBMITTED'
        )

        # Confirm that the notification is initially unread.
        self.assertFalse(notification.is_read)

        # Confirm that the message refers to the submitted complaint.
        self.assertIn(
            complaint.title,
            notification.message
        )

    def test_submit_complaint_notifies_active_administrators(self):
        # Create an active administrator.
        administrator = User.objects.create_user(
            username='test_admin',
            password='TestPassword123!',
            role='ADMIN',
            is_active=True
        )

        # Submit a new complaint as the citizen.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the administrator's notification.
        notification = Notification.objects.get(
            complaint=complaint,
            recipient=administrator
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'New Community Complaint'
        )

        # Confirm the notification type.
        self.assertEqual(
            notification.notification_type,
            'COMPLAINT_SUBMITTED'
        )

        # Confirm the notification is initially unread.
        self.assertFalse(notification.is_read)

        # Confirm the notification identifies the complaint.
        self.assertIn(
            complaint.title,
            notification.message
        )

        # Confirm the citizen still receives their confirmation.
        self.assertTrue(
            Notification.objects.filter(
                complaint=complaint,
                recipient=self.citizen,
                title='Complaint Submitted Successfully'
            ).exists()
        )


    def test_submit_complaint_rejects_blank_title(self):
        # Make a copy of the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Replace the title with an empty value.
        invalid_data['title'] = ''

        # Confirm that Django rejects the invalid complaint.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_rejects_blank_description(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Replace the description with an empty value.
        invalid_data['description'] = ''

        # Confirm that Django rejects the complaint.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_rejects_blank_location(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Replace the location with an empty value.
        invalid_data['location'] = ''

        # Confirm that Django rejects the complaint.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_rejects_oversized_image(self):
        # Create a simulated image file larger than 5 MB.
        oversized_image = SimpleUploadedFile(
            name='large_image.jpg',
            content=b'x' * (5 * 1024 * 1024 + 1),
            content_type='image/jpeg'
        )

        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Attach the oversized image.
        invalid_data['image'] = oversized_image

        # Confirm that Django rejects the oversized image.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )



    def test_submit_complaint_rejects_incomplete_gps_coordinates(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide latitude without longitude.
        invalid_data['latitude'] = -1.286389

        # Confirm that Django rejects incomplete coordinates.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )



    def test_submit_complaint_accepts_complete_gps_coordinates(self):
        # Copy the valid complaint information.
        valid_data = self.complaint_data.copy()

        # Provide both GPS coordinates as exact decimal values.
        valid_data['latitude'] = Decimal('-1.286389')
        valid_data['longitude'] = Decimal('36.817223')

        # Submit the complaint.
        complaint = submit_complaint(**valid_data)

        # Confirm that both coordinates were saved correctly.
        self.assertEqual(
            complaint.latitude,
            Decimal('-1.286389')
        )
        self.assertEqual(
            complaint.longitude,
            Decimal('36.817223')
        )

        # Confirm that the complaint exists.
        self.assertTrue(
            Complaint.objects.filter(id=complaint.id).exists()
        )



    def test_submit_complaint_rejects_invalid_latitude(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide an invalid latitude and a valid longitude.
        invalid_data['latitude'] = Decimal('95.000000')
        invalid_data['longitude'] = Decimal('36.817223')

        # Confirm that Django rejects the invalid coordinates.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )




    def test_submit_complaint_rejects_invalid_longitude(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide a valid latitude and invalid longitude.
        invalid_data['latitude'] = Decimal('-1.286389')
        invalid_data['longitude'] = Decimal('185.000000')

        # Confirm that Django rejects the invalid coordinates.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )



    def test_submit_complaint_accepts_missing_gps_coordinates(self):
        # Copy the valid complaint information.
        valid_data = self.complaint_data.copy()

        # Explicitly leave both GPS coordinates empty.
        valid_data['latitude'] = None
        valid_data['longitude'] = None

        # Submit the complaint.
        complaint = submit_complaint(**valid_data)

        # Confirm that the complaint was saved.
        self.assertIsNotNone(complaint.id)

        # Confirm that both GPS coordinates remain empty.
        self.assertIsNone(complaint.latitude)
        self.assertIsNone(complaint.longitude)

        # Confirm that the location description was preserved.
        self.assertEqual(complaint.location, 'Nairobi')


    def test_submit_complaint_rejects_title_exceeding_max_length(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Create a title containing 201 characters.
        invalid_data['title'] = 'A' * 201

        # Confirm that Django rejects the title.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )



    def test_submit_complaint_rejects_whitespace_only_description(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide a description containing only spaces.
        invalid_data['description'] = '     '

        # Confirm that Django rejects the description.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_rejects_whitespace_only_title(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide a title containing only spaces.
        invalid_data['title'] = '     '

        # Confirm that Django rejects the title.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_rejects_whitespace_only_location(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide a location containing only spaces.
        invalid_data['location'] = '     '

        # Confirm that Django rejects the location.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_rejects_invalid_category(self):
        # Copy the valid complaint information.
        invalid_data = self.complaint_data.copy()

        # Provide a category that is not in the allowed choices.
        invalid_data['category'] = 'INVALID_CATEGORY'

        # Confirm that Django rejects the invalid category.
        from django.core.exceptions import ValidationError

        with self.assertRaises(ValidationError):
            submit_complaint(**invalid_data)

        # Confirm that no complaint was saved.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )


    def test_submit_complaint_starts_with_submitted_status(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that its initial status is SUBMITTED.
        self.assertEqual(
            complaint.status,
            Complaint.Status.SUBMITTED
        )


    def test_submit_complaint_is_linked_to_reporting_citizen(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the complaint belongs to the submitting citizen.
        self.assertEqual(
            complaint.reported_by,
            self.citizen
        )


    def test_submit_complaint_notification_belongs_to_citizen(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the notification created for this complaint.
        notification = Notification.objects.get(
            complaint=complaint
        )

        # Confirm that the notification belongs to the citizen.
        self.assertEqual(
            notification.recipient,
            self.citizen
        )


    def test_submit_complaint_creates_correct_notification_type(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the notification created for this complaint.
        notification = Notification.objects.get(
            complaint=complaint
        )

        # Confirm that the notification type is correct.
        self.assertEqual(
            notification.notification_type,
            'COMPLAINT_SUBMITTED'
        )


    def test_submit_complaint_creates_correct_notification_title(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the notification created for this complaint.
        notification = Notification.objects.get(
            complaint=complaint
        )

        # Confirm that the notification title is correct.
        self.assertEqual(
            notification.title,
            'Complaint Submitted Successfully'
        )


    def test_submit_complaint_creates_correct_notification_message(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the notification created for this complaint.
        notification = Notification.objects.get(
            complaint=complaint
        )

        # Build the expected notification message.
        expected_message = (
            f'Your complaint "{complaint.title}" '
            'has been submitted successfully and is awaiting review.'
        )

        # Confirm that the notification message is correct.
        self.assertEqual(
            notification.message,
            expected_message
        )


    def test_submit_complaint_notification_is_unread(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the notification created for this complaint.
        notification = Notification.objects.get(
            complaint=complaint
        )

        # Confirm that the notification is initially unread.
        self.assertFalse(notification.is_read)


    def test_submit_complaint_creates_only_one_notification(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Count notifications linked to this complaint.
        notification_count = Notification.objects.filter(
            complaint=complaint
        ).count()

        # Confirm that exactly one notification was created.
        self.assertEqual(
            notification_count,
            1
        )


    def test_submit_complaint_status_history_records_correct_user(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the initial status history entry.
        history = ComplaintStatusHistory.objects.get(
            complaint=complaint
        )

        # Confirm that the submitting citizen is recorded.
        self.assertEqual(
            history.changed_by,
            self.citizen
        )


    def test_submit_complaint_creates_correct_initial_history_note(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the initial status history entry.
        history = ComplaintStatusHistory.objects.get(
            complaint=complaint
        )

        # Confirm that the history note is correct.
        self.assertEqual(
            history.note,
            'Complaint submitted.'
        )


    def test_submit_complaint_initial_history_has_empty_previous_status(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the initial status history entry.
        history = ComplaintStatusHistory.objects.get(
            complaint=complaint
        )

        # Confirm that there was no previous status.
        self.assertEqual(
            history.previous_status,
            ''
        )


    def test_submit_complaint_initial_history_has_submitted_status(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the initial status history entry.
        history = ComplaintStatusHistory.objects.get(
            complaint=complaint
        )

        # Confirm that the new status is SUBMITTED.
        self.assertEqual(
            history.new_status,
            Complaint.Status.SUBMITTED
        )


    def test_submit_complaint_creates_only_one_complaint(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Count all complaints in the test database.
        complaint_count = Complaint.objects.count()

        # Confirm that exactly one complaint was created.
        self.assertEqual(
            complaint_count,
            1
        )

        # Confirm that the returned complaint has been saved.
        self.assertTrue(
            Complaint.objects.filter(pk=complaint.pk).exists()
        )

    def test_submit_complaint_preserves_selected_category(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the selected category is saved correctly.
        self.assertEqual(
            complaint.category,
            Complaint.Category.WATER
        )


    @patch('complaints.services.analyse_complaint')
    def test_submit_complaint_saves_ai_recommendations(
        self,
        mock_analyse_complaint
    ):
        # Create a department that matches the AI prediction.
        department = Department.objects.create(
            department_type=Department.DepartmentType.WATER,
            name='AI Water Department'
        )

        # Simulate the results returned by the AI analysis service.
        mock_analyse_complaint.return_value = {
            'category': 'WATER',
            'confidence': 0.85,
            'department': department
        }

        # Submit a complaint through the normal business logic.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the saved complaint from the test database.
        complaint.refresh_from_db()

        # Confirm that the AI category was saved.
        self.assertEqual(
            complaint.ai_suggested_category,
            'WATER'
        )

        # Confirm that the AI confidence was saved correctly.
        self.assertEqual(
            complaint.ai_confidence,
            Decimal('0.85')
        )

        # Confirm that the suggested department was saved.
        self.assertEqual(
            complaint.ai_suggested_department,
            department
        )

        # Confirm that the AI analysis notes were saved.
        self.assertIn(
            'AI predicted WATER',
            complaint.ai_analysis_notes
        )

        # Confirm that the AI service was called.
        mock_analyse_complaint.assert_called_once_with(
            title=self.complaint_data['title'],
            description=self.complaint_data['description']
        )



    @patch('complaints.services.analyse_complaint')
    def test_submit_complaint_succeeds_when_ai_analysis_fails(
        self,
        mock_analyse_complaint
    ):
        # Simulate an unexpected AI service failure.
        mock_analyse_complaint.side_effect = Exception(
            'AI analysis service unavailable.'
        )

        # Submit the complaint despite the AI failure.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the saved complaint.
        complaint.refresh_from_db()

        # Confirm that the complaint was successfully saved.
        self.assertIsNotNone(complaint.id)

        # Confirm that the citizen's selected category is preserved.
        self.assertEqual(
            complaint.category,
            Complaint.Category.WATER
        )

        # Confirm that AI recommendations remain empty.
        self.assertEqual(
            complaint.ai_suggested_category,
            ''
        )

        self.assertIsNone(
            complaint.ai_confidence
        )

        self.assertIsNone(
            complaint.ai_suggested_department
        )

        # Confirm that the initial status history was created.
        self.assertTrue(
            ComplaintStatusHistory.objects.filter(
                complaint=complaint,
                new_status=Complaint.Status.SUBMITTED
            ).exists()
        )

        # Confirm that the citizen still receives a notification.
        self.assertTrue(
            Notification.objects.filter(
                complaint=complaint,
                recipient=self.citizen,
                notification_type='COMPLAINT_SUBMITTED'
            ).exists()
        )



    def test_submit_complaint_preserves_submitted_title(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the submitted title is preserved.
        self.assertEqual(
            complaint.title,
            'Broken public water tap'
        )


    def test_submit_complaint_preserves_submitted_description(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the submitted description is preserved.
        self.assertEqual(
            complaint.description,
            'The public water tap is leaking.'
        )


    def test_submit_complaint_preserves_submitted_location(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Confirm that the submitted location is preserved.
        self.assertEqual(
            complaint.location,
            'Nairobi'
        )


    def test_submit_complaint_can_be_retrieved_from_database(self):
        # Submit a valid complaint.
        complaint = submit_complaint(**self.complaint_data)

        # Retrieve the complaint from the database.
        saved_complaint = Complaint.objects.get(
            pk=complaint.pk
        )

        # Confirm that the retrieved record has the correct information.
        self.assertEqual(
            saved_complaint.title,
            self.complaint_data['title']
        )

        self.assertEqual(
            saved_complaint.description,
            self.complaint_data['description']
        )



    @patch('complaints.services.create_notification')
    def test_submit_complaint_rolls_back_when_notification_fails(
        self,
        mock_create_notification
    ):
        # Simulate a failure when creating the notification.
        mock_create_notification.side_effect = Exception(
            'Notification service failed.'
        )

        # Confirm that the submission fails.
        with self.assertRaises(Exception):
            submit_complaint(**self.complaint_data)

        # Confirm that the complaint was rolled back.
        self.assertEqual(
            Complaint.objects.count(),
            0
        )

        # Confirm that the initial status history was rolled back.
        self.assertEqual(
            ComplaintStatusHistory.objects.count(),
            0
        )



class ChangeComplaintStatusTests(TestCase):
    """
    Tests the complaint status update process,
    including status changes and permissions.
    """

    def setUp(self):
        # Create the citizen who reports the complaint.
        self.citizen = User.objects.create_user(
            username='status_test_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        # Create an administrator.
        self.admin = User.objects.create_user(
            username='status_test_admin',
            password='TestPassword123!',
            role='ADMIN'
        )

        # Submit a complaint to use in the tests.
        self.complaint = submit_complaint(
            title='Broken streetlight',
            description='The streetlight is not working.',
            category=Complaint.Category.LIGHTING,
            location='Nairobi',
            reported_by=self.citizen
        )

    def test_admin_can_move_complaint_to_under_review(self):
        # Ask the administrator to review the complaint.
        updated_complaint = change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.UNDER_REVIEW,
            changed_by=self.admin,
            note='Administrator started reviewing the complaint.'
        )

        # Confirm that the complaint status was updated.
        self.assertEqual(
            updated_complaint.status,
            Complaint.Status.UNDER_REVIEW
        )



    def test_status_change_creates_history_record(self):
        # Change the complaint status as an administrator.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.UNDER_REVIEW,
            changed_by=self.admin,
            note='Administrator started reviewing the complaint.'
        )

        # Retrieve the history record for this status change.
        history = ComplaintStatusHistory.objects.get(
            complaint=self.complaint,
            new_status=Complaint.Status.UNDER_REVIEW
        )

        # Verify the previous status.
        self.assertEqual(
            history.previous_status,
            Complaint.Status.SUBMITTED
        )

        # Verify the new status.
        self.assertEqual(
            history.new_status,
            Complaint.Status.UNDER_REVIEW
        )

        # Verify the administrator who made the change.
        self.assertEqual(
            history.changed_by,
            self.admin
        )

        # Verify the explanation recorded in the history.
        self.assertEqual(
            history.note,
            'Administrator started reviewing the complaint.'
        )




    def test_status_change_notifies_reporting_citizen(self):
        # Change the complaint status to UNDER_REVIEW.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.UNDER_REVIEW,
            changed_by=self.admin,
            note='Complaint is being reviewed.'
        )

        # Retrieve the notification sent to the citizen.
        notification = Notification.objects.get(
            complaint=self.complaint,
            notification_type='COMPLAINT_REVIEWED'
        )

        # Confirm that the original reporting citizen receives it.
        self.assertEqual(
            notification.recipient,
            self.citizen
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'Complaint Status Update'
        )

        # Confirm that the notification refers to the new status.
        self.assertIn(
            'Under Review',
            notification.message
        )

        # Confirm that the notification is initially unread.
        self.assertFalse(notification.is_read)


    def test_status_change_notifies_administrator_when_work_starts(self):
        # Move the complaint to UNDER_REVIEW first.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.UNDER_REVIEW,
            changed_by=self.admin,
            note='Complaint is being reviewed.'
        )

        # Move the complaint to ASSIGNED.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.ASSIGNED,
            changed_by=self.admin,
            note='Complaint assigned to field staff.'
        )

        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='notification_test_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Notification Test Lighting'
        )

        # Create an active assignment.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Field staff starts working on the complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.IN_PROGRESS,
            changed_by=field_staff,
            note='Repair work has started.'
        )

        # Retrieve the administrator's notification.
        notification = Notification.objects.get(
            complaint=self.complaint,
            recipient=self.admin,
            notification_type='WORK_STARTED'
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'Complaint Requires Attention'
        )

        # Confirm the notification mentions the new status.
        self.assertIn(
            'In Progress',
            notification.message
        )

        # Confirm the notification is initially unread.
        self.assertFalse(notification.is_read)

    def test_status_change_notifies_administrator_when_work_is_resolved(self):
        # Move the complaint to UNDER_REVIEW.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.UNDER_REVIEW,
            changed_by=self.admin,
            note='Complaint is being reviewed.'
        )

        # Move the complaint to ASSIGNED.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.ASSIGNED,
            changed_by=self.admin,
            note='Complaint assigned to field staff.'
        )

        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='resolved_notification_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Resolved Notification Lighting'
        )

        # Create an active assignment.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Field staff starts working.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.IN_PROGRESS,
            changed_by=field_staff,
            note='Repair work has started.'
        )

        # Field staff marks the complaint as resolved.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.RESOLVED,
            changed_by=field_staff,
            note='The streetlight has been repaired.'
        )

        # Retrieve the administrator's resolution notification.
        notification = Notification.objects.get(
            complaint=self.complaint,
            recipient=self.admin,
            notification_type='COMPLAINT_RESOLVED'
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'Complaint Requires Attention'
        )

        # Confirm the notification mentions the resolved status.
        self.assertIn(
            'Resolved',
            notification.message
        )

        # Confirm the notification is initially unread.
        self.assertFalse(notification.is_read)

    def test_status_change_notifies_administrator_when_complaint_is_reopened(self):
        # Move the complaint to UNDER_REVIEW.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.UNDER_REVIEW,
            changed_by=self.admin,
            note='Complaint is being reviewed.'
        )

        # Move the complaint to ASSIGNED.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.ASSIGNED,
            changed_by=self.admin,
            note='Complaint assigned to field staff.'
        )

        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='reopened_notification_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Reopened Notification Lighting'
        )

        # Create an active assignment.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Start work on the complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.IN_PROGRESS,
            changed_by=field_staff,
            note='Repair work has started.'
        )

        # Mark the complaint as resolved.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.RESOLVED,
            changed_by=field_staff,
            note='The streetlight has been repaired.'
        )

        # Reopen the complaint as an administrator.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.REOPENED,
            changed_by=self.admin,
            note='The reported issue requires further attention.'
        )

        # Retrieve the administrator's reopening notification.
        notification = Notification.objects.get(
            complaint=self.complaint,
            recipient=self.admin,
            notification_type='COMPLAINT_REOPENED'
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'Complaint Requires Attention'
        )

        # Confirm the notification mentions the reopened status.
        self.assertIn(
            'Reopened',
            notification.message
        )

        # Confirm the notification is initially unread.
        self.assertFalse(notification.is_read)

    def test_status_change_notifies_administrator_when_complaint_is_rejected(self):
        # Reject the submitted complaint as an administrator.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.REJECTED,
            changed_by=self.admin,
            note='This complaint does not meet the reporting requirements.'
        )

        # Retrieve the administrator's rejection notification.
        notification = Notification.objects.get(
            complaint=self.complaint,
            recipient=self.admin,
            notification_type='COMPLAINT_REJECTED'
        )

        # Confirm the notification title.
        self.assertEqual(
            notification.title,
            'Complaint Requires Attention'
        )

        # Confirm the notification mentions the rejected status.
        self.assertIn(
            'Rejected',
            notification.message
        )

        # Confirm the notification is initially unread.
        self.assertFalse(notification.is_read)

    def test_citizen_cannot_change_complaint_status(self):
        # Attempt to change the complaint status as the citizen.
        with self.assertRaises(PermissionError):
            change_complaint_status(
                complaint_id=self.complaint.id,
                new_status=Complaint.Status.UNDER_REVIEW,
                changed_by=self.citizen,
                note='Citizen attempting to review complaint.'
            )

        # Retrieve the complaint again from the database.
        self.complaint.refresh_from_db()

        # Confirm that the status has not changed.
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.SUBMITTED
        )

        # Confirm that no additional history record was created.
        self.assertEqual(
            ComplaintStatusHistory.objects.filter(
                complaint=self.complaint
            ).count(),
            1
        )




    def test_admin_cannot_make_invalid_status_transition(self):
        # Attempt an invalid transition from SUBMITTED to CLOSED.
        with self.assertRaises(PermissionError):
            change_complaint_status(
                complaint_id=self.complaint.id,
                new_status=Complaint.Status.CLOSED,
                changed_by=self.admin,
                note='Attempting to close an unreviewed complaint.'
            )

        # Refresh the complaint from the database.
        self.complaint.refresh_from_db()

        # Confirm that its status remains unchanged.
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.SUBMITTED
        )

        # Confirm that no additional history was recorded.
        self.assertEqual(
            ComplaintStatusHistory.objects.filter(
                complaint=self.complaint
            ).count(),
            1
        )



    def test_field_staff_cannot_update_complaint_assigned_to_another_staff_member(self):
        # Create two field staff members.
        field_staff_1 = User.objects.create_user(
            username='field_staff_1',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        field_staff_2 = User.objects.create_user(
            username='field_staff_2',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the department responsible for the complaint.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Street Lighting'
        )

        # Move the complaint to ASSIGNED status.
        self.complaint.status = Complaint.Status.ASSIGNED
        self.complaint.save(update_fields=['status'])

        # Assign the complaint to field_staff_2, not field_staff_1.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff_2,
            assigned_by=self.admin
        )

        # field_staff_1 should not be allowed to start working on it.
        with self.assertRaises(PermissionError):
            change_complaint_status(
                complaint_id=self.complaint.id,
                new_status=Complaint.Status.IN_PROGRESS,
                changed_by=field_staff_1,
                note='Starting work on the complaint.'
            )

        # Confirm the complaint status did not change.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.ASSIGNED
        )


    def test_field_staff_without_active_assignment_cannot_update_complaint(self):
        # Create a field staff member who has no assignment.
        field_staff = User.objects.create_user(
        username='unassigned_field_staff',
        password='TestPassword123!',
        role='FIELD_STAFF'
        )

        # Move the complaint to ASSIGNED status.
        self.complaint.status = Complaint.Status.ASSIGNED
        self.complaint.save(update_fields=['status'])

        # Attempt to start working without an active assignment.
        with self.assertRaises(PermissionError):
            change_complaint_status(
                complaint_id=self.complaint.id,
                new_status=Complaint.Status.IN_PROGRESS,
                changed_by=field_staff,
                note='Attempting to start work without an assignment.'
           )

        # Confirm the complaint status remains unchanged.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.ASSIGNED
        )


    def test_assigned_field_staff_can_start_work(self):
        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='assigned_field_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Assigned Staff Lighting'
        )

        # Move the complaint to ASSIGNED status.
        self.complaint.status = Complaint.Status.ASSIGNED
        self.complaint.save(update_fields=['status'])

        # Assign the complaint to the field staff member.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Allow the assigned staff member to start working.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.IN_PROGRESS,
            changed_by=field_staff,
            note='Starting work on the complaint.'
        )

        # Confirm the status has changed.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.IN_PROGRESS
        )



    def test_field_staff_cannot_skip_to_resolved(self):
        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='skip_stage_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Skip Stage Lighting'
        )

        # Move the complaint to ASSIGNED status.
        self.complaint.status = Complaint.Status.ASSIGNED
        self.complaint.save(update_fields=['status'])

        # Assign the complaint to the field staff member.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Attempt to skip directly to RESOLVED.
        with self.assertRaises(PermissionError):
            change_complaint_status(
                complaint_id=self.complaint.id,
                new_status=Complaint.Status.RESOLVED,
                changed_by=field_staff,
                note='Attempting to skip the in-progress stage.'
            )

        # Confirm the complaint remains ASSIGNED.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.ASSIGNED
        )


    def test_assigned_field_staff_can_resolve_complaint(self):
        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='resolving_field_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Resolving Staff Lighting'
        )

        # Move the complaint to IN_PROGRESS status.
        self.complaint.status = Complaint.Status.IN_PROGRESS
        self.complaint.save(update_fields=['status'])

        # Assign the complaint to the field staff member.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Allow the assigned staff member to resolve the complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.RESOLVED,
            changed_by=field_staff,
            note='The streetlight has been repaired.'
        )

        # Confirm the complaint is now resolved.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.RESOLVED
        )


    def test_other_field_staff_cannot_resolve_complaint(self):
        # Create the assigned field staff member.
        assigned_staff = User.objects.create_user(
            username='actual_assigned_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create another field staff member.
        other_staff = User.objects.create_user(
            username='other_resolving_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Other Staff Lighting'
        )

        # Move the complaint to IN_PROGRESS.
        self.complaint.status = Complaint.Status.IN_PROGRESS
        self.complaint.save(update_fields=['status'])

        # Assign the complaint to the first staff member.
        Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=assigned_staff,
            assigned_by=self.admin
        )

        # The other staff member attempts to resolve it.
        with self.assertRaises(PermissionError):
            change_complaint_status(
                complaint_id=self.complaint.id,
                new_status=Complaint.Status.RESOLVED,
                changed_by=other_staff,
                note='Attempting to resolve another staff member complaint.'
            )

        # Confirm the complaint remains IN_PROGRESS.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.IN_PROGRESS
        )


    def test_closing_complaint_completes_active_assignments(self):
        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='closing_test_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Closing Test Lighting'
        )

        # Move the complaint to RESOLVED.
        self.complaint.status = Complaint.Status.RESOLVED
        self.complaint.save(update_fields=['status'])

        # Create an active assignment.
        assignment = Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Admin closes the resolved complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.CLOSED,
            changed_by=self.admin,
            note='Complaint closure confirmed.'
        )

        # Refresh the assignment from the database.
        assignment.refresh_from_db()

        # Confirm the assignment is completed.
        self.assertEqual(
            assignment.status,
            Assignment.Status.COMPLETED
        )

        # Confirm the complaint is closed.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.CLOSED
        )



    def test_closing_complaint_notifies_reporting_citizen(self):
        # Move the complaint to RESOLVED.
        self.complaint.status = Complaint.Status.RESOLVED
        self.complaint.save(update_fields=['status'])

        # Admin closes the complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.CLOSED,
            changed_by=self.admin,
            note='The reported issue has been resolved and closed.'
        )

        # Retrieve the notification sent to the citizen.
        notification = Notification.objects.get(
            recipient=self.citizen,
            notification_type='COMPLAINT_CLOSED'
        )

        # Confirm the notification belongs to the citizen.
        self.assertEqual(
            notification.recipient,
            self.citizen
        )

        # Confirm the notification has the correct title.
        self.assertEqual(
            notification.title,
            'Complaint Status Update'
        )

        # Confirm the notification is unread.
        self.assertFalse(notification.is_read)

        # Confirm that the notification mentions the closed status.
        self.assertIn(
            'Closed',
            notification.message
        )


    def test_reopening_complaint_cancels_active_assignments(self):
        # Create a field staff member.
        field_staff = User.objects.create_user(
            username='reopening_test_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create the responsible department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Reopening Test Lighting'
        )

        # Move the complaint to RESOLVED.
        self.complaint.status = Complaint.Status.RESOLVED
        self.complaint.save(update_fields=['status'])

        # Create an active assignment.
        assignment = Assignment.objects.create(
            complaint=self.complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=self.admin
        )

        # Reopen the complaint as an administrator.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.REOPENED,
            changed_by=self.admin,
            note='The citizen has reopened the complaint.'
        )

        # Refresh the assignment from the database.
        assignment.refresh_from_db()

        # Confirm the previous assignment is cancelled.
        self.assertEqual(
            assignment.status,
            Assignment.Status.CANCELLED
        )

        # Confirm the previous assignment remains in the database.
        self.assertTrue(
            Assignment.objects.filter(id=assignment.id).exists()
        )

        # Confirm the complaint is reopened.
        self.complaint.refresh_from_db()
        self.assertEqual(
            self.complaint.status,
            Complaint.Status.REOPENED
        )


class ImageRecognitionTests(TestCase):
    """
    Tests the CLIP image recognition prediction logic.

    These tests use mocked model outputs, so they do not
    download or load the actual pretrained CLIP model.
    """

    @patch('complaints.ai.image_recognition.load_image_model')
    def test_image_recognition_returns_top_three_categories(
        self,
        mock_load_model
    ):
        """
        Verify that image recognition returns the three
        highest-scoring complaint categories.
        """

        # Import the image recognition function and category names.
        from complaints.ai.image_recognition import (
            recognise_complaint_image,
            CATEGORY_NAMES
        )


        # Create a mock image processor.
        mock_processor = lambda **kwargs: {}

        # Create mock model outputs with eight category scores.
        mock_outputs = type(
            'MockOutputs',
            (),
            {
                'logits_per_image': torch.tensor([[
                    1.0, 2.0, 8.0, 3.0,
                    0.5, 0.2, 4.0, 0.1
                ]])
            }
        )()

        # Create a mock model that returns the prepared scores.
        mock_model = lambda **kwargs: mock_outputs

        # Make the model loader return our mock objects.
        mock_load_model.return_value = (
            mock_model,
            mock_processor
        )

        # Create a small valid image for the test.
        image_buffer = BytesIO()
        Image.new("RGB", (10, 10), color="green").save(
            image_buffer,
            format="PNG"
        )
        image_buffer.seek(0)


        # Run image recognition using the test PNG image.
        result = recognise_complaint_image(image_buffer)

        # Confirm that the highest-scoring category is WATER.
        self.assertEqual(result['category'], 'WATER')

        # Confirm that exactly three predictions are returned.
        self.assertEqual(len(result['top_categories']), 3)

        # Confirm the top three categories are correctly ordered.
        self.assertEqual(
            [item['category'] for item in result['top_categories']],
            ['WATER', 'ENVIRONMENT', 'DRAINAGE']
        )

        # Calculate the expected softmax scores independently.
        expected_scores = torch.softmax(
            torch.tensor([
                1.0, 2.0, 8.0, 3.0,
                0.5, 0.2, 4.0, 0.1
            ]),
            dim=0
        )

        # Confirm that the highest confidence score is correct.
        self.assertAlmostEqual(
            result['confidence'],
            expected_scores[2].item(),
            places=4
        )

        # Confirm that the uncertainty indicator is returned.
        self.assertIn("is_uncertain", result)

        # Confirm that the uncertainty indicator is a Boolean.
        self.assertIsInstance(result["is_uncertain"], bool)

        # Confirm that the score margin is returned.
        self.assertIn("score_margin", result)

        # Confirm that the score margin is the actual difference
        # between the highest and second-highest softmax scores.
        expected_margin = (
            expected_scores[2] - expected_scores[6]
        ).item()

        self.assertAlmostEqual(
            result['score_margin'],
            expected_margin,
            places=4
        )

        # Confirm that all returned categories are valid.
        for prediction in result['top_categories']:
            self.assertIn(
                prediction['category'],
                CATEGORY_NAMES
            )

        # Confirm that the existing confidence key is preserved.
        self.assertAlmostEqual(
            result['confidence'],
            result['top_categories'][0]['score'],
            places=4
        )

    @patch('complaints.ai.image_recognition.load_image_model')
    def test_image_recognition_flags_close_predictions_as_uncertain(
            self,
            mock_load_model
        ):
            """Verify that close category scores are flagged as uncertain."""

            from complaints.ai.image_recognition import recognise_complaint_image

            # Create a mock processor.
            mock_processor = lambda **kwargs: {}

            # Give WATER and ENVIRONMENT very similar scores.
            mock_outputs = type(
                'MockOutputs',
                (),
                {
                    'logits_per_image': torch.tensor([[
                        5.0, 1.0, 5.05, 2.0,
                        0.5, 0.2, 1.0, 0.1
                    ]])
                }
            )()

            # Create a mock model that returns the prepared scores.
            mock_model = lambda **kwargs: mock_outputs

            # Supply the mock model and processor.
            mock_load_model.return_value = (
                mock_model,
                mock_processor
            )

            # Create a small test image.
            image_buffer = BytesIO()
            Image.new("RGB", (10, 10), color="green").save(
                image_buffer,
                format="PNG"
            )
            image_buffer.seek(0)

            # Analyse the image.
            result = recognise_complaint_image(image_buffer)

            # Confirm that the prediction is marked uncertain.
            self.assertTrue(result["is_uncertain"])

            # Confirm that the score margin is below the threshold.
            self.assertLess(result["score_margin"], 0.10)


    @patch('complaints.ai.image_recognition.load_image_model')
    def test_image_recognition_accepts_clear_prediction(
        self,
        mock_load_model
    ):
        """Verify that a clear category prediction is not flagged as uncertain."""

        from complaints.ai.image_recognition import recognise_complaint_image

        # Create a mock processor.
        mock_processor = lambda **kwargs: {}

        # Give WATER a significantly higher score than other categories.
        mock_outputs = type(
            'MockOutputs',
            (),
            {
                'logits_per_image': torch.tensor([[
                    1.0, 2.0, 8.0, 3.0,
                    0.5, 0.2, 4.0, 0.1
                ]])
            }
        )()

        # Create a mock model.
        mock_model = lambda **kwargs: mock_outputs

        # Supply the mock model and processor.
        mock_load_model.return_value = (
            mock_model,
            mock_processor
        )

        # Create a small test image.
        image_buffer = BytesIO()
        Image.new("RGB", (10, 10), color="green").save(
            image_buffer,
            format="PNG"
        )
        image_buffer.seek(0)

        # Analyse the image.
        result = recognise_complaint_image(image_buffer)

        # Confirm that WATER is the predicted category.
        self.assertEqual(result["category"], "WATER")

        # Confirm that the prediction is not uncertain.
        self.assertFalse(result["is_uncertain"])

        # Confirm that the score margin exceeds the threshold.
        self.assertGreater(result["score_margin"], 0.10)


class HotspotAnalysisTests(TestCase):
    """
    Automated tests for the AI-powered community
    hotspot analysis service.
    """

    def setUp(self):
        # Create a citizen account to report test complaints.
        self.citizen = User.objects.create_user(
            username='hotspot_test_citizen',
            email='hotspot_test@example.com',
            password='TestPassword123!',
            role='CITIZEN'
        )

    def create_complaint(
        self,
        title,
        location,
        status=Complaint.Status.SUBMITTED,
        category=Complaint.Category.WATER,
        latitude=None,
        longitude=None
    ):
        """
        Reusable helper for creating test complaints.
        """

        return Complaint.objects.create(
            title=title,
            description=f'Test description for {title}',
            location=location,
            reported_by=self.citizen,
            status=status,
            category=category,
            latitude=latitude,
            longitude=longitude
        )

    def test_summary_counts_resolved_and_closed_but_not_rejected(self):
        """
        Confirm that only RESOLVED and CLOSED complaints
        are counted as resolved.
        """

        # Create complaints with different statuses.
        self.create_complaint(
            title='Resolved water issue',
            location='Location A',
            status=Complaint.Status.RESOLVED
        )

        self.create_complaint(
            title='Closed drainage issue',
            location='Location B',
            status=Complaint.Status.CLOSED
        )

        self.create_complaint(
            title='Rejected road issue',
            location='Location C',
            status=Complaint.Status.REJECTED
        )

        self.create_complaint(
            title='New water issue',
            location='Location D',
            status=Complaint.Status.SUBMITTED
        )

        # Run the community hotspot analysis.
        result = analyse_community_hotspots()

        # Verify the summary counts.
        self.assertEqual(result['summary']['total_complaints'], 4)
        self.assertEqual(
            result['summary']['resolved_or_closed_complaints'],
            2
        )
        self.assertEqual(
            result['summary']['unresolved_complaints'],
            1
        )

    def test_summary_counts_only_valid_gps_coordinates(self):
        """
        Confirm that GPS coverage excludes missing or invalid
        coordinate pairs.
        """

        # Create a complaint with valid GPS coordinates.
        self.create_complaint(
            title='Valid GPS complaint',
            location='Location A',
            latitude=Decimal('-1.286389'),
            longitude=Decimal('36.817223')
        )

        # Create a complaint without GPS coordinates.
        self.create_complaint(
            title='Missing GPS complaint',
            location='Location B'
        )

        # Create a complaint with an invalid latitude.
        self.create_complaint(
            title='Invalid latitude complaint',
            location='Location C',
            latitude=Decimal('91.000000'),
            longitude=Decimal('36.817223')
        )

        # Create a complaint with an invalid longitude.
        self.create_complaint(
            title='Invalid longitude complaint',
            location='Location D',
            latitude=Decimal('-1.286389'),
            longitude=Decimal('181.000000')
        )

        # Run the community hotspot analysis.
        result = analyse_community_hotspots()

        # Only one of the four complaints has valid GPS coordinates.
        self.assertEqual(
            result['summary']['gps_enabled_complaints'],
            1
        )
        self.assertEqual(
            result['summary']['missing_gps_complaints'],
            3
        )
        self.assertEqual(
            result['summary']['gps_coverage_percentage'],
            25.0
        )


    def test_geographical_cluster_requires_three_nearby_reports(self):
        """
        Confirm that three nearby GPS reports are grouped
        into one geographical hotspot.
        """

        # Create three complaints within 0.5 km of each other.
        self.create_complaint(
            title='Water leakage report 1',
            location='Location A',
            latitude=Decimal('-1.286389'),
            longitude=Decimal('36.817223')
        )

        self.create_complaint(
            title='Water leakage report 2',
            location='Location B',
            latitude=Decimal('-1.286400'),
            longitude=Decimal('36.817230')
        )

        self.create_complaint(
            title='Water leakage report 3',
            location='Location C',
            latitude=Decimal('-1.286410'),
            longitude=Decimal('36.817240')
        )

        # Run geographical hotspot detection.
        result = detect_geographical_hotspots()

        # Confirm that one geographical cluster was detected.
        self.assertEqual(len(result['hotspots']), 1)

        # Confirm that the cluster contains all three reports.
        self.assertEqual(
            result['hotspots'][0]['total_complaints'],
            3
        )


    def test_recurring_location_normalizes_case_and_whitespace(self):
        """
        Confirm that location descriptions with different
        capitalization and whitespace are grouped together.
        """

        # Create two reports describing the same location differently.
        self.create_complaint(
            title='Water leakage report',
            location='  Obama Estate, Nairobi  ',
            status=Complaint.Status.SUBMITTED
        )

        self.create_complaint(
            title='Broken water pipe report',
            location='obama estate, nairobi',
            status=Complaint.Status.CLOSED
        )

        # Create another report at a different location.
        self.create_complaint(
            title='Blocked drainage report',
            location='Kasarani, Nairobi'
        )

        # Run recurring location detection.
        result = detect_recurring_locations()

        # Confirm that only one recurring location was identified.
        self.assertEqual(len(result), 1)

        # Confirm that both matching reports were grouped together.
        self.assertEqual(result[0]['total_complaints'], 2)

        # Confirm that one report is unresolved.
        self.assertEqual(result[0]['unresolved_complaints'], 1)

        # Confirm that CLOSED is counted as resolved.
        self.assertEqual(result[0]['resolved_or_closed_complaints'], 1)


    def test_calculate_distance_km(self):
        """
        Confirm that the Haversine formula calculates
        geographical distance correctly.
        """

        # Distance between the same coordinates should be zero.
        same_location_distance = calculate_distance_km(
            0, 0, 0, 0
        )

        self.assertAlmostEqual(
            same_location_distance,
            0,
            places=5
        )

        # One degree of longitude at the equator is approximately
        # 111.195 kilometres.
        known_distance = calculate_distance_km(
            0, 0, 0, 1
        )

        self.assertAlmostEqual(
            known_distance,
            111.195,
            delta=0.1
        )



    def test_nearby_unresolved_complaints_filters_ineligible_reports(self):
        """
        Confirm that nearby analysis returns only valid, unassigned
        unresolved complaints within the 5 km search radius.
        """

        # Create an administrator who will create assignments.
        admin = User.objects.create_user(
            username='hotspot_test_admin',
            email='hotspot_admin@example.com',
            password='TestPassword123!',
            role='ADMIN'
        )

        # Create two field staff members.
        field_staff = User.objects.create_user(
            username='hotspot_test_staff',
            email='hotspot_staff@example.com',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        another_staff = User.objects.create_user(
            username='hotspot_test_staff_2',
            email='hotspot_staff_2@example.com',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create a department for the assignments.
        department = Department.objects.create(
            department_type=Department.DepartmentType.WATER,
            name='Hotspot Test Water Department'
        )

        # Create the field staff member's active assignment
        # with valid GPS coordinates.
        assigned_complaint = self.create_complaint(
            title='Staff assigned water complaint',
            location='Location A',
            status=Complaint.Status.IN_PROGRESS,
            latitude=Decimal('-1.286389'),
            longitude=Decimal('36.817223')
        )

        Assignment.objects.create(
            complaint=assigned_complaint,
            department=department,
            assigned_to=field_staff,
            assigned_by=admin,
            status=Assignment.Status.ACTIVE
        )

        # Create an unassigned unresolved complaint within 5 km.
        nearby_complaint = self.create_complaint(
            title='Nearby unassigned water complaint',
            location='Location B',
            status=Complaint.Status.SUBMITTED,
            latitude=Decimal('-1.290000'),
            longitude=Decimal('36.820000')
        )

        # Create another nearby complaint that is already assigned.
        already_assigned = self.create_complaint(
            title='Already assigned nearby complaint',
            location='Location C',
            status=Complaint.Status.SUBMITTED,
            latitude=Decimal('-1.291000'),
            longitude=Decimal('36.821000')
        )

        Assignment.objects.create(
            complaint=already_assigned,
            department=department,
            assigned_to=another_staff,
            assigned_by=admin,
            status=Assignment.Status.ACTIVE
        )

        # Create an unresolved complaint outside the 5 km radius.
        far_complaint = self.create_complaint(
            title='Far away water complaint',
            location='Location D',
            status=Complaint.Status.SUBMITTED,
            latitude=Decimal('-1.400000'),
            longitude=Decimal('36.900000')
        )

        # Create a complaint with invalid GPS coordinates.
        invalid_complaint = self.create_complaint(
            title='Invalid GPS water complaint',
            location='Location E',
            status=Complaint.Status.SUBMITTED,
            latitude=Decimal('91.000000'),
            longitude=Decimal('36.817223')
        )

        # Find nearby unresolved complaints using this staff member's
        # active assignments as the reference locations.
        active_assignments = Assignment.objects.filter(
            assigned_to=field_staff,
            status=Assignment.Status.ACTIVE
        )

        result = find_nearby_unresolved_complaints(
            active_assignments
        )

        # Confirm that a valid reference location was found.
        self.assertTrue(result['reference_locations_available'])

        # Only the nearby, unassigned complaint should be returned.
        self.assertEqual(len(result['nearby_complaints']), 1)

        self.assertEqual(
            result['nearby_complaints'][0]['title'],
            nearby_complaint.title
        )

class HotspotAnalysisAPITests(TestCase):
    """
    Automated tests for hotspot API authentication
    and role-based access permissions.
    """

    def setUp(self):
        # Create an API client for sending HTTP requests.
        self.client = APIClient(HTTP_HOST='localhost')

        # Create an administrator.
        self.admin = User.objects.create_user(
            username='hotspot_api_admin',
            email='hotspot_api_admin@example.com',
            password='TestPassword123!',
            role='ADMIN'
        )

        # Create a field staff member.
        self.field_staff = User.objects.create_user(
            username='hotspot_api_staff',
            email='hotspot_api_staff@example.com',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        # Create a citizen.
        self.citizen = User.objects.create_user(
            username='hotspot_api_citizen',
            email='hotspot_api_citizen@example.com',
            password='TestPassword123!',
            role='CITIZEN'
        )

        # Define the hotspot API endpoint.
        self.url = reverse('community-hotspot-analysis')

    def test_admin_can_access_hotspot_analysis(self):
        """Administrators should receive community-wide analysis."""

        self.client.force_authenticate(user=self.admin)

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, 200)

        self.assertIn('summary', response.data)
        self.assertIn('geographical_analysis', response.data)
        self.assertIn('recurring_locations', response.data)

    def test_field_staff_can_access_restricted_hotspot_analysis(self):
        """Field staff should receive their permitted hotspot analysis."""

        self.client.force_authenticate(user=self.field_staff)

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, 200)

        self.assertIn('summary', response.data)
        self.assertIn('geographical_analysis', response.data)
        self.assertIn('recurring_locations', response.data)
        self.assertIn('nearby_unresolved_reports', response.data)

    def test_citizen_cannot_access_hotspot_analysis(self):
        """Citizens should be denied access to hotspot analysis."""

        self.client.force_authenticate(user=self.citizen)

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, 403)

    def test_unauthenticated_user_cannot_access_hotspot_analysis(self):
        """Unauthenticated users should be denied access."""

        self.client.force_authenticate(user=None)

        response = self.client.get(self.url)

        self.assertEqual(response.status_code, 401)