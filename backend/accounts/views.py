
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, BasePermission

from .models import User
from .serializers import (
    AdminPasswordResetSerializer,
    UserSerializer,
    CitizenRegistrationSerializer,
    EmployeeRegistrationSerializer,
)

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



class CitizenRegistrationView(generics.CreateAPIView):
    """
    Allows members of the public to register as MtaaSmart AI citizens.

    Registration is public, so users do not need to log in first.
    The serializer ensures every newly registered account has
    the CITIZEN role.
    """

    serializer_class = CitizenRegistrationSerializer
    permission_classes = [AllowAny]




class IsAdministrator(BasePermission):
    """
    Allows access only to authenticated administrators.
    """

    def has_permission(self, request, view):
        return (
            request.user
            and request.user.is_authenticated
            and request.user.role == User.Role.ADMIN
        )


class EmployeeRegistrationView(generics.CreateAPIView):
    """
    Allows administrators to create employee accounts.
    """

    serializer_class = EmployeeRegistrationSerializer
    permission_classes = [IsAdministrator]



class UserUpdateView(generics.UpdateAPIView):
    """
    Allows administrators to update existing user accounts.

    Administrators can edit names, email, phone number,
    role and account status.
    """

    serializer_class = UserSerializer
    permission_classes = [IsAdministrator]
    queryset = User.objects.all()



class AdminPasswordResetView(generics.GenericAPIView):
    """
    Allows administrators to reset another user's password.

    Only administrators can access this endpoint.
    """

    serializer_class = AdminPasswordResetSerializer
    permission_classes = [IsAdministrator]
    queryset = User.objects.all()

    def post(self, request, *args, **kwargs):
        # Find the user whose password needs to be reset.
        user = self.get_object()

        # Validate the new password.
        serializer = self.get_serializer(
            data=request.data,
            context={'user': user}
        )

        serializer.is_valid(raise_exception=True)

        # Save the new password securely.
        serializer.save()

        return Response({
            'message': 'User password reset successfully.'
        }, status=status.HTTP_200_OK)