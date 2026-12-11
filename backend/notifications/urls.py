from django.urls import path

from .views import (
    NotificationListView,
    MarkNotificationAsReadView,
    UnreadNotificationCountView,  # Handles unread notification count requests.
)


# Defines the API endpoints for notification operations.
urlpatterns = [

    # Returns notifications belonging to the logged-in user.
    path(
        '',
        NotificationListView.as_view(),
        name='notification-list'
    ),

    # Returns the number of unread notifications for the logged-in user.
    path(
        'unread-count/',
        UnreadNotificationCountView.as_view(),
        name='notification-unread-count'
    ),

    # Marks a specific notification as read.
    path(
        '<int:pk>/read/',
        MarkNotificationAsReadView.as_view(),
        name='notification-mark-read'
    ),
]
