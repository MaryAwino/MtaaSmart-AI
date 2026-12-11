
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import User
from .serializers import UserSerializer


class UserListView(generics.ListAPIView):
    """
    Lists user accounts for the administrator dashboard.

    Only administrators can access the user directory.
    """

    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Prevent citizens and field staff from accessing the user directory.
        if self.request.user.role != 'ADMIN':
            return User.objects.none()

        return User.objects.all().order_by('-date_joined')



class UserProfileView(generics.RetrieveAPIView):
    """
    Returns the profile of the currently authenticated user.

    The frontend uses this endpoint to identify the logged-in
    user and determine their application role.
    """

    serializer_class = UserSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user
