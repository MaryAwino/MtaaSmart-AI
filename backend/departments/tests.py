
from django.test import TestCase
from django.db import IntegrityError, transaction
from django.utils import timezone

from departments.models import Department


class DepartmentModelTests(TestCase):

    def test_department_can_be_created(self):
        # Create a department with valid information.
        department = Department.objects.create(
            department_type=Department.DepartmentType.ROADS,
            name='Test Roads Department',
            description='Handles road maintenance.'
        )

        # Confirm the department was saved correctly.
        self.assertIsNotNone(department.id)
        self.assertEqual(
            department.department_type,
            Department.DepartmentType.ROADS
        )
        self.assertEqual(department.name, 'Test Roads Department')
        self.assertEqual(
            department.description,
            'Handles road maintenance.'
        )

    def test_department_is_active_by_default(self):
        # Departments should be active when first created.
        department = Department.objects.create(
            department_type=Department.DepartmentType.WATER,
            name='Test Water Department'
        )

        self.assertTrue(department.is_active)

    def test_department_can_be_marked_inactive(self):
        # Administrators should be able to deactivate a department.
        department = Department.objects.create(
            department_type=Department.DepartmentType.HEALTH,
            name='Test Health Department'
        )

        department.is_active = False
        department.save()

        department.refresh_from_db()

        self.assertFalse(department.is_active)

    def test_department_description_is_optional(self):
        # A department can exist without a description.
        department = Department.objects.create(
            department_type=Department.DepartmentType.WASTE,
            name='Test Waste Department'
        )

        self.assertEqual(department.description, '')

    def test_department_name_must_be_unique(self):
        # The same department name must not be stored twice.
        Department.objects.create(
            department_type=Department.DepartmentType.ROADS,
            name='Unique Roads Department'
        )

        # A nested transaction allows us to test the database error safely.
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                Department.objects.create(
                    department_type=Department.DepartmentType.ROADS,
                    name='Unique Roads Department'
                )

    def test_department_creation_date_is_recorded(self):
        # Django should automatically record when a department is created.
        department = Department.objects.create(
            department_type=Department.DepartmentType.LIGHTING,
            name='Test Lighting Department'
        )

        self.assertIsNotNone(department.created_at)
        self.assertLessEqual(
            department.created_at,
            timezone.now()
        )

    def test_department_string_representation(self):
        # The department name should be displayed as its readable name.
        department = Department.objects.create(
            department_type=Department.DepartmentType.DRAINAGE,
            name='Test Drainage Department'
        )

        self.assertEqual(
            str(department),
            'Test Drainage Department'
        )

    def test_all_department_types_are_available(self):
        # Confirm that all eight supported department categories exist.
        expected_types = {
            'ROADS',
            'WASTE',
            'WATER',
            'DRAINAGE',
            'HEALTH',
            'LIGHTING',
            'ENVIRONMENT',
            'OTHER'
        }

        actual_types = {
            value for value, label in Department.DepartmentType.choices
        }

        self.assertSetEqual(actual_types, expected_types)

