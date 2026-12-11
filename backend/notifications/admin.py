
from django.contrib import admin
from .models import Notification


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    """
    Configures how notifications appear in Django Admin.
    """

    # Displays these fields in the notification list.
    list_display = (
        'title',
        'recipient',
        'complaint',
        'notification_type',
        'is_read',
        'created_at',
    )

    # Allows administrators to filter notifications.
    list_filter = (
        'notification_type',
        'is_read',
        'created_at',
    )

    # Allows searching by title, message and recipient username.
    search_fields = (
        'title',
        'message',
        'recipient__username',
    )

    # Makes the read status editable directly from the list.
    list_editable = ('is_read',)

    # Displays newest notifications first.
    ordering = ('-created_at',)

