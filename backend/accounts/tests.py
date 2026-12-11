
from django.test import TestCase
from django.contrib import admin
from django.contrib.auth import get_user_model

from .admin import CustomUserAdmin


User = get_user_model()


class UserModelTests(TestCase):
    """Tests for the custom MtaaSmart AI user model."""

    def test_create_user(self):
        # A user should be saved successfully with the required credentials.
        user = User.objects.create_user(
            username='citizen1',
            email='citizen@example.com',
            password='SecurePass123!'
        )

        self.assertEqual(User.objects.count(), 1)
        self.assertEqual(user.username, 'citizen1')

    def test_default_role_is_citizen(self):
        # New accounts should automatically receive the CITIZEN role.
        user = User.objects.create_user(
            username='citizen1',
            password='SecurePass123!'
        )

        self.assertEqual(user.role, User.Role.CITIZEN)

    def test_create_user_with_admin_role(self):
        user = User.objects.create_user(
            username='admin1',
            password='SecurePass123!',
            role=User.Role.ADMIN
        )

        self.assertEqual(user.role, User.Role.ADMIN)

    def test_create_user_with_field_staff_role(self):
        user = User.objects.create_user(
            username='staff1',
            password='SecurePass123!',
            role=User.Role.FIELD_STAFF
        )

        self.assertEqual(user.role, User.Role.FIELD_STAFF)

    def test_phone_number_is_optional(self):
        # A user can be created without providing a phone number.
        user = User.objects.create_user(
            username='citizen1',
            password='SecurePass123!'
        )

        self.assertEqual(user.phone_number, '')

    def test_phone_number_can_be_saved(self):
        user = User.objects.create_user(
            username='citizen1',
            password='SecurePass123!',
            phone_number='+254712345678'
        )

        self.assertEqual(user.phone_number, '+254712345678')

    def test_password_is_hashed(self):
        # Django must never store the original password as plain text.
        user = User.objects.create_user(
            username='citizen1',
            password='SecurePass123!'
        )

        self.assertNotEqual(user.password, 'SecurePass123!')
        self.assertTrue(user.password.startswith('pbkdf2_'))

    def test_password_can_be_verified(self):
        user = User.objects.create_user(
            username='citizen1',
            password='SecurePass123!'
        )

        self.assertTrue(user.check_password('SecurePass123!'))
        self.assertFalse(user.check_password('WrongPassword123!'))

    def test_username_must_be_unique(self):
        User.objects.create_user(
            username='citizen1',
            password='SecurePass123!'
        )

        # The inherited AbstractUser model enforces unique usernames.
        with self.assertRaises(Exception):
            User.objects.create_user(
                username='citizen1',
                password='AnotherPass123!'
            )

    def test_string_representation(self):
        user = User.objects.create_user(
            username='mary',
            password='SecurePass123!',
            role=User.Role.ADMIN
        )

        self.assertEqual(str(user), 'mary (ADMIN)')


class UserAdminTests(TestCase):
    """Tests for the custom user configuration in Django Admin."""

    def test_custom_user_admin_is_registered(self):
        # The custom user model should be registered with the admin site.
        self.assertIn(User, admin.site._registry)

        self.assertIsInstance(
            admin.site._registry[User],
            CustomUserAdmin
        )

    def test_admin_list_display_includes_custom_fields(self):
        admin_config = admin.site._registry[User]

        self.assertIn('role', admin_config.list_display)
        self.assertIn('phone_number', admin_config.list_display)

    def test_admin_edit_form_includes_custom_fields(self):
        admin_config = admin.site._registry[User]

        field_names = [
            field
            for section_name, section in admin_config.fieldsets
            for field in section['fields']
        ]

        self.assertIn('role', field_names)
        self.assertIn('phone_number', field_names)

    def test_admin_add_form_includes_custom_fields(self):
        admin_config = admin.site._registry[User]

        field_names = [
            field
            for section_name, section in admin_config.add_fieldsets
            for field in section['fields']
        ]

        self.assertIn('role', field_names)
        self.assertIn('phone_number', field_names)

