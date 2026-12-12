
from django.test import TestCase
from django.contrib import admin
from django.contrib.auth import get_user_model

from .admin import CustomUserAdmin
from rest_framework.test import APITestCase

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



class CitizenRegistrationAPITests(APITestCase):
    """Tests for public citizen registration."""

    def test_public_citizen_registration(self):
        # A visitor should register without logging in.
        response = self.client.post(
            '/users/register/',
            {
                'username': 'public_citizen',
                'first_name': 'Jane',
                'last_name': 'Citizen',
                'email': 'jane@example.com',
                'password': 'Strong-Random-Password-2026!',
                'phone_number': '+254712345678',
            },
            format='json'
        )

        self.assertEqual(response.status_code, 201)

        # Confirm the account was created with the CITIZEN role.
        user = User.objects.get(username='public_citizen')
        self.assertEqual(user.role, User.Role.CITIZEN)

        # Confirm the password was securely hashed.
        self.assertTrue(
            user.check_password('Strong-Random-Password-2026!')
        )

        # Confirm the password is not returned in the API response.
        self.assertNotIn('password', response.data)

    def test_public_registration_cannot_create_admin(self):
        # Attempt to register with an elevated role.
        response = self.client.post(
            '/users/register/',
            {
                'username': 'fake_admin',
                'first_name': 'Fake',
                'last_name': 'Admin',
                'email': 'fakeadmin@example.com',
                'password': 'Strong-Random-Password-2026!',
                'role': 'ADMIN',
            },
            format='json'
        )

        self.assertEqual(response.status_code, 201)

        user = User.objects.get(username='fake_admin')
        self.assertEqual(user.role, User.Role.CITIZEN)

    def test_duplicate_username_is_rejected(self):
        User.objects.create_user(
            username='existing_citizen',
            email='existing@example.com',
            password='Strong-Random-Password-2026!'
        )

        response = self.client.post(
            '/users/register/',
            {
                'username': 'existing_citizen',
                'first_name': 'Another',
                'last_name': 'Citizen',
                'email': 'another@example.com',
                'password': 'Another-Strong-Password-2026!',
            },
            format='json'
        )

        self.assertEqual(response.status_code, 400)



class EmployeeRegistrationAPITests(APITestCase):
    """Tests for administrator-only employee account creation."""

    def setUp(self):
        # Create an administrator who can register employees.
        self.admin = User.objects.create_user(
            username='test_admin',
            password='Admin-Strong-Password-2026!',
            role=User.Role.ADMIN
        )

        self.registration_data = {
            'username': 'new_staff',
            'first_name': 'John',
            'last_name': 'Employee',
            'email': 'john@example.com',
            'password': 'Employee-Strong-Password-2026!',
            'phone_number': '+254712345678',
            'role': 'FIELD_STAFF',
        }

    def test_admin_can_create_field_staff(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.post(
            '/users/create-employee/',
            self.registration_data,
            format='json'
        )

        self.assertEqual(response.status_code, 201)

        employee = User.objects.get(username='new_staff')
        self.assertEqual(employee.role, User.Role.FIELD_STAFF)
        self.assertTrue(
            employee.check_password(
                'Employee-Strong-Password-2026!'
            )
        )
        self.assertNotIn('password', response.data)

    def test_admin_can_create_another_admin(self):
        self.client.force_authenticate(user=self.admin)

        data = {
            **self.registration_data,
            'username': 'another_admin',
            'email': 'anotheradmin@example.com',
            'role': 'ADMIN',
        }

        response = self.client.post(
            '/users/create-employee/',
            data,
            format='json'
        )

        self.assertEqual(response.status_code, 201)

        new_admin = User.objects.get(username='another_admin')
        self.assertEqual(new_admin.role, User.Role.ADMIN)

    def test_citizen_cannot_create_employee(self):
        citizen = User.objects.create_user(
            username='test_citizen',
            password='Citizen-Strong-Password-2026!',
            role=User.Role.CITIZEN
        )

        self.client.force_authenticate(user=citizen)

        response = self.client.post(
            '/users/create-employee/',
            self.registration_data,
            format='json'
        )

        self.assertEqual(response.status_code, 403)
        self.assertFalse(
            User.objects.filter(username='new_staff').exists()
        )

    def test_field_staff_cannot_create_employee(self):
        staff = User.objects.create_user(
            username='test_field_staff',
            password='Staff-Strong-Password-2026!',
            role=User.Role.FIELD_STAFF
        )

        self.client.force_authenticate(user=staff)

        response = self.client.post(
            '/users/create-employee/',
            self.registration_data,
            format='json'
        )

        self.assertEqual(response.status_code, 403)
        self.assertFalse(
            User.objects.filter(username='new_staff').exists()
        )

    def test_unauthenticated_user_cannot_create_employee(self):
        response = self.client.post(
            '/users/create-employee/',
            self.registration_data,
            format='json'
        )

        self.assertIn(response.status_code, [401, 403])
        self.assertFalse(
            User.objects.filter(username='new_staff').exists()
        )



class UserUpdateAPITests(APITestCase):
    """Tests for administrator-only user account editing."""

    def setUp(self):
        # Create an administrator.
        self.admin = User.objects.create_user(
            username='edit_admin',
            password='Admin-Strong-Password-2026!',
            role=User.Role.ADMIN
        )

        # Create a citizen account to edit.
        self.citizen = User.objects.create_user(
            username='edit_citizen',
            first_name='Jane',
            last_name='Citizen',
            email='jane@example.com',
            password='Citizen-Strong-Password-2026!',
            role=User.Role.CITIZEN
        )

        self.update_data = {
            'first_name': 'Janet',
            'last_name': 'Updated',
            'email': 'janet@example.com',
            'phone_number': '+254700123456',
        }

        self.url = f'/users/{self.citizen.id}/'

    def test_admin_can_edit_user_information(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.patch(
            self.url,
            self.update_data,
            format='json'
        )

        self.assertEqual(response.status_code, 200)

        self.citizen.refresh_from_db()

        self.assertEqual(self.citizen.first_name, 'Janet')
        self.assertEqual(self.citizen.last_name, 'Updated')
        self.assertEqual(self.citizen.email, 'janet@example.com')
        self.assertEqual(
            self.citizen.phone_number,
            '+254700123456'
        )

        # Passwords must never appear in API responses.
        self.assertNotIn('password', response.data)

    def test_citizen_cannot_edit_another_user(self):
        self.client.force_authenticate(user=self.citizen)

        response = self.client.patch(
            self.url,
            self.update_data,
            format='json'
        )

        self.assertEqual(response.status_code, 403)

    def test_field_staff_cannot_edit_users(self):
        staff = User.objects.create_user(
            username='edit_staff',
            password='Staff-Strong-Password-2026!',
            role=User.Role.FIELD_STAFF
        )

        self.client.force_authenticate(user=staff)

        response = self.client.patch(
            self.url,
            self.update_data,
            format='json'
        )

        self.assertEqual(response.status_code, 403)

    def test_unauthenticated_user_cannot_edit_users(self):
        response = self.client.patch(
            self.url,
            self.update_data,
            format='json'
        )

        self.assertIn(response.status_code, [401, 403])



class AdminPasswordResetAPITests(APITestCase):
    """Tests for administrator-only password resets."""

    def setUp(self):
        # Create an administrator account.
        self.admin = User.objects.create_user(
            username='password_admin',
            password='Admin-Strong-Password-2026!',
            role=User.Role.ADMIN
        )

        # Create a citizen account whose password will be reset.
        self.citizen = User.objects.create_user(
            username='password_citizen',
            password='Old-Strong-Password-2026!',
            role=User.Role.CITIZEN
        )

        # Define a strong replacement password.
        self.reset_data = {
            'new_password': 'New-Strong-Password-2026!'
        }

        # Target the citizen's password reset endpoint.
        self.url = f'/users/{self.citizen.id}/reset-password/'

    def test_admin_can_reset_user_password(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.post(
            self.url,
            self.reset_data,
            format='json'
        )

        self.assertEqual(response.status_code, 200)

        # Confirm Django stored the new password securely.
        self.citizen.refresh_from_db()
        self.assertTrue(
            self.citizen.check_password('New-Strong-Password-2026!')
        )

        # Confirm the old password no longer works.
        self.assertFalse(
            self.citizen.check_password('Old-Strong-Password-2026!')
        )

        # Confirm the API never returns the password.
        self.assertNotIn('password', response.data)
        self.assertNotIn('new_password', response.data)

    def test_citizen_cannot_reset_password(self):
        self.client.force_authenticate(user=self.citizen)

        response = self.client.post(
            self.url,
            self.reset_data,
            format='json'
        )

        self.assertEqual(response.status_code, 403)

    def test_field_staff_cannot_reset_password(self):
        staff = User.objects.create_user(
            username='password_staff',
            password='Staff-Strong-Password-2026!',
            role=User.Role.FIELD_STAFF
        )

        self.client.force_authenticate(user=staff)

        response = self.client.post(
            self.url,
            self.reset_data,
            format='json'
        )

        self.assertEqual(response.status_code, 403)

    def test_unauthenticated_user_cannot_reset_password(self):
        response = self.client.post(
            self.url,
            self.reset_data,
            format='json'
        )

        self.assertIn(response.status_code, [401, 403])

    def test_weak_password_is_rejected(self):
        self.client.force_authenticate(user=self.admin)

        response = self.client.post(
            self.url,
            {'new_password': '123'},
            format='json'
        )

        self.assertEqual(response.status_code, 400)
