
from django.db import models
from django.conf import settings


class Notification(models.Model):
    """
    Stores notifications sent to users about complaint-related activities.
    Each notification belongs to a recipient and a specific complaint.
    """

    # Defines the events that can trigger a notification.
    NOTIFICATION_TYPES = [
        ('COMPLAINT_SUBMITTED', 'Complaint Submitted'),
        ('COMPLAINT_REVIEWED', 'Complaint Reviewed'),
        ('COMPLAINT_ASSIGNED', 'Complaint Assigned'),
        ('WORK_STARTED', 'Work Started'),
        ('COMPLAINT_RESOLVED', 'Complaint Resolved'),
        ('COMPLAINT_CLOSED', 'Complaint Closed'),
        ('COMPLAINT_REJECTED', 'Complaint Rejected'),
        ('COMPLAINT_REOPENED', 'Complaint Reopened'),
        
    ]

    # Identifies the user who should receive this notification.
    # AUTH_USER_MODEL ensures we use our custom User model.
    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='notifications'
    )

    # Links the notification to the complaint that triggered it.
    # A string reference avoids directly importing the Complaint model.
    complaint = models.ForeignKey(
        'complaints.Complaint',
        on_delete=models.CASCADE,
        related_name='notifications'
    )

    # Stores a short heading describing the notification.
    title = models.CharField(max_length=255)

    # Stores the detailed notification message.
    message = models.TextField()

    # Records the type of event that generated the notification.
    notification_type = models.CharField(
        max_length=50,
        choices=NOTIFICATION_TYPES
    )

    # Tracks whether the recipient has read the notification.
    # New notifications are unread by default.
    is_read = models.BooleanField(default=False)

    # Automatically records when the notification is created.
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        """
        Returns a readable representation of the notification
        when viewed in Django Admin or the Django shell.
        """
        return f"{self.title} - {self.recipient}"

