
from datetime import timedelta

from django.test import TestCase
from django.core.exceptions import ValidationError
from django.utils import timezone

from accounts.models import User
from complaints.models import Complaint, ComplaintStatusHistory
from departments.models import Department
from assignments.models import Assignment
from assignments.services import create_assignment
from notifications.models import Notification


class CreateAssignmentTests(TestCase):

    def setUp(self):
        self.admin = User.objects.create_user(
            username='assignment_admin',
            password='TestPassword123!',
            role='ADMIN'
        )

        self.field_staff = User.objects.create_user(
            username='assignment_field_staff',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        self.citizen = User.objects.create_user(
            username='assignment_citizen',
            password='TestPassword123!',
            role='CITIZEN'
        )

        self.department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Assignment Test Lighting'
        )

        self.complaint = Complaint.objects.create(
            title='Broken streetlight',
            description='Streetlight not working.',
            category=Complaint.Category.LIGHTING,
            location='Nairobi',
            reported_by=self.citizen,
            status=Complaint.Status.UNDER_REVIEW
        )

    def test_admin_can_assign_complaint_to_field_staff(self):
        assignment = create_assignment(
            complaint_id=self.complaint.id,
            department=self.department,
            assigned_to=self.field_staff,
            assigned_by=self.admin,
            notes='Please repair the broken streetlight.'
        )

        self.assertIsNotNone(assignment.id)
        self.assertEqual(assignment.assigned_to, self.field_staff)
        self.assertEqual(assignment.assigned_by, self.admin)
        self.assertEqual(assignment.department, self.department)
        self.assertEqual(assignment.status, Assignment.Status.ACTIVE)

        self.complaint.refresh_from_db()

        self.assertEqual(
            self.complaint.status,
            Complaint.Status.ASSIGNED
        )
        self.assertEqual(self.complaint.department, self.department)

    def test_assignment_creates_notification_for_field_staff(self):
        create_assignment(
            complaint_id=self.complaint.id,
            department=self.department,
            assigned_to=self.field_staff,
            assigned_by=self.admin
        )

        notification = Notification.objects.filter(
            recipient=self.field_staff,
            complaint=self.complaint,
            notification_type='COMPLAINT_ASSIGNED'
        ).first()

        self.assertIsNotNone(notification)
        self.assertEqual(
            notification.title,
            'New Complaint Assignment'
        )

    def test_non_admin_cannot_assign_complaint(self):
        with self.assertRaises(PermissionError):
            create_assignment(
                complaint_id=self.complaint.id,
                department=self.department,
                assigned_to=self.field_staff,
                assigned_by=self.citizen
            )

        self.assertEqual(
            Assignment.objects.filter(complaint=self.complaint).count(),
            0
        )

    def test_citizen_cannot_receive_assignment(self):
        with self.assertRaises(PermissionError):
            create_assignment(
                complaint_id=self.complaint.id,
                department=self.department,
                assigned_to=self.citizen,
                assigned_by=self.admin
            )

        self.assertEqual(
            Assignment.objects.filter(complaint=self.complaint).count(),
            0
        )

    def test_complaint_not_under_review_cannot_be_assigned(self):
        self.complaint.status = Complaint.Status.SUBMITTED
        self.complaint.save()

        with self.assertRaises(ValidationError):
            create_assignment(
                complaint_id=self.complaint.id,
                department=self.department,
                assigned_to=self.field_staff,
                assigned_by=self.admin
            )

        self.assertEqual(
            Assignment.objects.filter(complaint=self.complaint).count(),
            0
        )

    def test_inactive_department_cannot_receive_assignment(self):
        self.department.is_active = False
        self.department.save()

        with self.assertRaises(ValidationError):
            create_assignment(
                complaint_id=self.complaint.id,
                department=self.department,
                assigned_to=self.field_staff,
                assigned_by=self.admin
            )

        self.assertEqual(
            Assignment.objects.filter(complaint=self.complaint).count(),
            0
        )

    def test_wrong_department_cannot_receive_complaint(self):
        wrong_department = Department.objects.create(
            department_type=Department.DepartmentType.WATER,
            name='Assignment Test Water'
        )

        with self.assertRaises(ValidationError):
            create_assignment(
                complaint_id=self.complaint.id,
                department=wrong_department,
                assigned_to=self.field_staff,
                assigned_by=self.admin
            )

        self.assertEqual(
            Assignment.objects.filter(complaint=self.complaint).count(),
            0
        )

    def test_assignment_creates_status_history(self):
        create_assignment(
            complaint_id=self.complaint.id,
            department=self.department,
            assigned_to=self.field_staff,
            assigned_by=self.admin
        )

        history = ComplaintStatusHistory.objects.filter(
            complaint=self.complaint,
            new_status=Complaint.Status.ASSIGNED
        ).first()

        self.assertIsNotNone(history)
        self.assertEqual(history.changed_by, self.admin)

    def test_due_date_cannot_be_before_assignment_date(self):
        assignment = Assignment(
            complaint=self.complaint,
            department=self.department,
            assigned_to=self.field_staff,
            assigned_by=self.admin,
            assigned_at=timezone.now(),
            due_date=timezone.now() - timedelta(days=1)
        )

        with self.assertRaises(ValidationError):
            assignment.full_clean()

    def test_complaint_cannot_have_two_active_assignments(self):
        create_assignment(
            complaint_id=self.complaint.id,
            department=self.department,
            assigned_to=self.field_staff,
            assigned_by=self.admin
        )

        second_staff = User.objects.create_user(
            username='assignment_field_staff_2',
            password='TestPassword123!',
            role='FIELD_STAFF'
        )

        with self.assertRaises(ValidationError):
            create_assignment(
                complaint_id=self.complaint.id,
                department=self.department,
                assigned_to=second_staff,
                assigned_by=self.admin
            )

        self.assertEqual(
            Assignment.objects.filter(
                complaint=self.complaint,
                status=Assignment.Status.ACTIVE
            ).count(),
            1
        )


    def test_closing_complaint_completes_active_assignment(self):

        # Create an active assignment for the test complaint.
        assignment = create_assignment(
            complaint_id=self.complaint.id,
            department=self.department,
            assigned_to=self.field_staff,
            assigned_by=self.admin
        )

        # Import the service responsible for complaint status changes.
        from complaints.services import change_complaint_status

        # Field staff starts working on the assigned complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.IN_PROGRESS,
            changed_by=self.field_staff,
            note='Field work started.'
        )

        # Field staff marks the work as resolved.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.RESOLVED,
            changed_by=self.field_staff,
            note='Repair work completed.'
        )

        # Administrator verifies and closes the complaint.
        change_complaint_status(
            complaint_id=self.complaint.id,
            new_status=Complaint.Status.CLOSED,
            changed_by=self.admin,
            note='Administrator verified the completed work.'
        )

        # Retrieve the latest assignment record from the database.
        assignment.refresh_from_db()

        # Confirm that closing the complaint completed its assignment.
        self.assertEqual(
            assignment.status,
            Assignment.Status.COMPLETED
        )