
# Import the Notification model so we can create notification records.
from .models import Notification


def create_notification(
    *,
    recipient,
    complaint,
    title,
    message,
    notification_type
):
    """
    Creates a notification for a user about a complaint-related event.

    This reusable function allows other application services
    to generate notifications without duplicating database logic.
    """

    # Create and save a new notification in the database.
    notification = Notification.objects.create(
        recipient=recipient,
        complaint=complaint,
        title=title,
        message=message,
        notification_type=notification_type
    )

    # Return the created notification for further use.
    return notification
