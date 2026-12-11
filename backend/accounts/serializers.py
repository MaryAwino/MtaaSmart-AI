
from rest_framework import serializers

from .models import User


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
