
from rest_framework import serializers
from .models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    """
    Converts Notification model instances into JSON
    and validates notification data.
    """

    class Meta:
        # Specifies the model this serializer works with.
        model = Notification

        # Defines the fields exposed through the API.
        fields = [
            'id',
            'recipient',
            'complaint',
            'title',
            'message',
            'notification_type',
            'is_read',
            'created_at',
        ]

        # Prevents clients from changing these fields directly.
        read_only_fields = [
            'id',
            'recipient',
            'created_at',
        ]
