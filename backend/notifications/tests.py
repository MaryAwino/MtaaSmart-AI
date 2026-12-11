
from django.test import TestCase
from django.urls import reverse
from django.utils import timezone

from rest_framework.test import APITestCase
from rest_framework import status

from accounts.models import User
from complaints.models import Complaint
from notifications.models import Notification
from notifications.services import create_notification


class NotificationModelTests(TestCase):
    """Tests notification model fields and database behaviour."""

    def setUp(self):
        # Create a citizen who will receive notifications.
        self.citizen = User.objects.create_user(
            username='notification_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        # Create a complaint associated with the notification.
        self.complaint = Complaint.objects.create(
            title='Blocked drainage',
            description='Drainage is blocked.',
            category=Complaint.Category.DRAINAGE,
            location='Nairobi',
            reported_by=self.citizen
        )

    def test_notification_can_be_created(self):
        # Create a notification with valid information.
        notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='Complaint Received',
            message='Your complaint has been received.',
            notification_type='COMPLAINT_SUBMITTED'
        )

        # Confirm that the notification was saved correctly.
        self.assertIsNotNone(notification.id)
        self.assertEqual(notification.recipient, self.citizen)
        self.assertEqual(notification.complaint, self.complaint)
        self.assertEqual(notification.title, 'Complaint Received')

    def test_notification_is_unread_by_default(self):
        # New notifications should be unread until the recipient views them.
        notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='New Update',
            message='There is an update.',
            notification_type='COMPLAINT_REVIEWED'
        )

        self.assertFalse(notification.is_read)

    def test_notification_can_be_marked_as_read(self):
        # Create an unread notification.
        notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='New Update',
            message='There is an update.',
            notification_type='COMPLAINT_REVIEWED'
        )

        # Update and save its read status.
        notification.is_read = True
        notification.save()

        notification.refresh_from_db()

        self.assertTrue(notification.is_read)

    def test_notification_creation_date_is_recorded(self):
        # Django should automatically record the creation time.
        notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='New Update',
            message='There is an update.',
            notification_type='COMPLAINT_REVIEWED'
        )

        self.assertIsNotNone(notification.created_at)
        self.assertLessEqual(notification.created_at, timezone.now())

    def test_notification_string_representation(self):
        # The notification should display its title and recipient.
        notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='Complaint Assigned',
            message='Your complaint was assigned.',
            notification_type='COMPLAINT_ASSIGNED'
        )

        self.assertEqual(
            str(notification),
            f'Complaint Assigned - {self.citizen}'
        )

    def test_all_notification_types_are_available(self):
        # Confirm that all supported notification events are defined.
        expected_types = {
            'COMPLAINT_SUBMITTED',
            'COMPLAINT_REVIEWED',
            'COMPLAINT_ASSIGNED',
            'WORK_STARTED',
            'COMPLAINT_RESOLVED',
            'COMPLAINT_CLOSED',
            'COMPLAINT_REJECTED',
            'COMPLAINT_REOPENED'
        }

        actual_types = {
            value for value, label in Notification.NOTIFICATION_TYPES
        }

        self.assertSetEqual(actual_types, expected_types)


class CreateNotificationServiceTests(TestCase):
    """Tests the reusable notification creation service."""

    def setUp(self):
        self.citizen = User.objects.create_user(
            username='service_notification_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        self.complaint = Complaint.objects.create(
            title='Water leakage',
            description='Water is leaking from a pipe.',
            category=Complaint.Category.WATER,
            location='Nairobi',
            reported_by=self.citizen
        )

    def test_create_notification_service_saves_notification(self):
        # Use the service to create a notification.
        notification = create_notification(
            recipient=self.citizen,
            complaint=self.complaint,
            title='Complaint Received',
            message='Your complaint has been received.',
            notification_type='COMPLAINT_SUBMITTED'
        )

        # Confirm the returned object and database record are correct.
        self.assertIsNotNone(notification.id)
        self.assertTrue(
            Notification.objects.filter(id=notification.id).exists()
        )
        self.assertEqual(notification.recipient, self.citizen)
        self.assertEqual(notification.complaint, self.complaint)

    def test_create_notification_returns_notification_object(self):
        # The service should return the created model instance.
        notification = create_notification(
            recipient=self.citizen,
            complaint=self.complaint,
            title='Complaint Update',
            message='Your complaint is under review.',
            notification_type='COMPLAINT_REVIEWED'
        )

        self.assertIsInstance(notification, Notification)


class NotificationAPITests(APITestCase):
    """Tests notification API access and user-specific permissions."""

    def setUp(self):
        # Create two citizens to test notification privacy.
        self.citizen = User.objects.create_user(
            username='api_notification_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        self.other_citizen = User.objects.create_user(
            username='other_notification_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        # Create a complaint for the first citizen.
        self.complaint = Complaint.objects.create(
            title='Broken streetlight',
            description='Streetlight is not working.',
            category=Complaint.Category.LIGHTING,
            location='Nairobi',
            reported_by=self.citizen
        )

        # Create notifications belonging to the first citizen.
        self.notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='Complaint Submitted',
            message='Your complaint was submitted.',
            notification_type='COMPLAINT_SUBMITTED'
        )

        self.second_notification = Notification.objects.create(
            recipient=self.citizen,
            complaint=self.complaint,
            title='Complaint Reviewed',
            message='Your complaint is under review.',
            notification_type='COMPLAINT_REVIEWED'
        )

        # Create a notification belonging to another citizen.
        self.other_notification = Notification.objects.create(
            recipient=self.other_citizen,
            complaint=self.complaint,
            title='Private Notification',
            message='This belongs to another user.',
            notification_type='COMPLAINT_SUBMITTED'
        )

        # Define the API endpoint URLs using their registered names.
        self.list_url = reverse('notification-list')
        self.unread_count_url = reverse('notification-unread-count')
        self.mark_read_url = reverse(
            'notification-mark-read',
            kwargs={'pk': self.notification.id}
        )

    def test_authenticated_user_can_view_own_notifications(self):
        # Authenticate as the first citizen.
        self.client.force_authenticate(user=self.citizen)

        response = self.client.get(self.list_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

        # Confirm that notifications belonging to another user are hidden.
        returned_ids = {item['id'] for item in response.data}

        self.assertIn(self.notification.id, returned_ids)
        self.assertIn(self.second_notification.id, returned_ids)
        self.assertNotIn(self.other_notification.id, returned_ids)

    def test_unauthenticated_user_cannot_view_notifications(self):
        # Requests without authentication should be rejected.
        response = self.client.get(self.list_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    def test_user_can_mark_own_notification_as_read(self):
        # Authenticate as the notification recipient.
        self.client.force_authenticate(user=self.citizen)

        response = self.client.patch(self.mark_read_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(response.data['is_read'])

        # Confirm the change was saved in the database.
        self.notification.refresh_from_db()
        self.assertTrue(self.notification.is_read)

    def test_user_cannot_mark_another_users_notification_as_read(self):
        # Authenticate as a user who does not own this notification.
        self.client.force_authenticate(user=self.citizen)

        other_user_url = reverse(
            'notification-mark-read',
            kwargs={'pk': self.other_notification.id}
        )

        response = self.client.patch(other_user_url)

        # The view should hide notifications belonging to other users.
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

        self.other_notification.refresh_from_db()
        self.assertFalse(self.other_notification.is_read)

    def test_unread_notification_count_is_correct(self):
        # Authenticate as the first citizen.
        self.client.force_authenticate(user=self.citizen)

        response = self.client.get(self.unread_count_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['unread_count'], 2)

    def test_unread_count_excludes_read_notifications(self):
        # Mark one notification as read before requesting the count.
        self.notification.is_read = True
        self.notification.save()

        self.client.force_authenticate(user=self.citizen)

        response = self.client.get(self.unread_count_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['unread_count'], 1)

    def test_unread_count_excludes_other_users_notifications(self):
        # Mark the first citizen's notifications as read.
        Notification.objects.filter(
            recipient=self.citizen
        ).update(is_read=True)

        self.client.force_authenticate(user=self.citizen)

        response = self.client.get(self.unread_count_url)

        # The other citizen's unread notification must not be counted.
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['unread_count'], 0)

    def test_unauthenticated_user_cannot_check_unread_count(self):
        # Unauthenticated users should not access private notification counts.
        response = self.client.get(self.unread_count_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    def test_unauthenticated_user_cannot_mark_notification_as_read(self):
        # An unauthenticated request must not change notification status.
        response = self.client.patch(self.mark_read_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

        self.notification.refresh_from_db()
        self.assertFalse(self.notification.is_read)

