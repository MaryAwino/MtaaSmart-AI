
from rest_framework import serializers

from .models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework.validators import UniqueValidator

class UserSerializer(serializers.ModelSerializer):
    """
    Converts user accounts into JSON for the frontend.

    Passwords are deliberately excluded so they can never be
    exposed through user listing or detail API responses.
    """

    class Meta:
        model = User

        # Expose useful account information without sensitive credentials.
        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'role',
            'phone_number',
            'is_active',
            'date_joined',
        ]

        # Account identity and registration date are managed by the backend.
        read_only_fields = [
            'id',
            'username',
            'date_joined',
        ]

        # Prevent password information from being exposed.
        extra_kwargs = {
            'password': {'write_only': True},
        }


class CitizenRegistrationSerializer(serializers.ModelSerializer):
    """
    Handles public registration of new MtaaSmart AI citizens.

    Public users can create CITIZEN accounts only.
    Administrator and Field Staff roles cannot be selected.
    """

    # Require a unique username.
    username = serializers.CharField(
        validators=[
            UniqueValidator(queryset=User.objects.all())
        ]
    )

    # Require a unique email address.
    email = serializers.EmailField(
        validators=[
            UniqueValidator(queryset=User.objects.all())
        ]
    )

    # Accept the password during registration but never return it.
    password = serializers.CharField(
        write_only=True,
        required=True
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'password',
            'phone_number',
        ]

        read_only_fields = ['id']

    def validate_password(self, value):
        """
        Apply Django's configured password-strength validators.
        """
        validate_password(value)
        return value

    def create(self, validated_data):
        """
        Create a citizen account with a securely hashed password.

        The role is explicitly assigned by the backend.
        """
        validated_data['role'] = User.Role.CITIZEN

        return User.objects.create_user(**validated_data)



class EmployeeRegistrationSerializer(serializers.ModelSerializer):
    """
    Allows authorised administrators to create employee accounts.

    Only ADMIN and FIELD_STAFF roles are permitted.
    Public citizens cannot use this serializer.
    """

    username = serializers.CharField(
        validators=[
            UniqueValidator(queryset=User.objects.all())
        ]
    )

    email = serializers.EmailField(
        validators=[
            UniqueValidator(queryset=User.objects.all())
        ]
    )

    password = serializers.CharField(
        write_only=True,
        required=True
    )

    # Employees can only be created with these two roles.
    role = serializers.ChoiceField(
        choices=[
            User.Role.ADMIN,
            User.Role.FIELD_STAFF,
        ]
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'password',
            'phone_number',
            'role',
        ]

        read_only_fields = ['id']

    def validate_password(self, value):
        """Apply Django password-strength validation."""
        validate_password(value)
        return value

    def create(self, validated_data):
        """Create an employee account with a hashed password."""
        return User.objects.create_user(**validated_data)



class AdminPasswordResetSerializer(serializers.Serializer):
    """
    Allows an administrator to set a new password for a user.

    The password is write-only and is never returned in API responses.
    """

    new_password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password]
    )

    def save(self, **kwargs):
        # Retrieve the user account being updated.
        user = self.context['user']

        # Hash and save the new password securely.
        user.set_password(self.validated_data['new_password'])
        user.save(update_fields=['password'])

        return user