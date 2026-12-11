
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Notification
from .serializers import NotificationSerializer


class NotificationListView(generics.ListAPIView):
    """
    Returns notifications belonging to the currently logged-in user.
    """

    # Defines the serializer used to convert notifications into JSON.
    serializer_class = NotificationSerializer

    # Only authenticated users can access their notifications.
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Retrieve only notifications belonging to the logged-in user.
        # This prevents users from viewing other people's notifications.
        return Notification.objects.filter(
            recipient=self.request.user
        ).order_by('-created_at')


class MarkNotificationAsReadView(APIView):
    """
    Allows an authenticated user to mark their own notification as read.
    """

    # Requires the user to be authenticated.
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        # Find the notification only if it belongs to the current user.
        # A user cannot mark another user's notification as read.
        notification = get_object_or_404(
            Notification,
            pk=pk,
            recipient=request.user
        )

        # Update the notification's read status.
        notification.is_read = True
        notification.save(update_fields=['is_read'])

        # Return the updated notification as JSON.
        serializer = NotificationSerializer(notification)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )



class UnreadNotificationCountView(APIView):
    """
    Returns the number of unread notifications
    belonging to the currently authenticated user.
    """

    # Only authenticated users can check their notification count.
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Count unread notifications belonging to the logged-in user.
        unread_count = Notification.objects.filter(
            recipient=request.user,
            is_read=False
        ).count()

        # Return the unread count as JSON.
        return Response(
            {'unread_count': unread_count},
            status=status.HTTP_200_OK
        )
