
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Department
from .serializers import DepartmentSerializer


class DepartmentListView(generics.ListAPIView):
    """
    Returns department records for the frontend.

    Administrators can see all departments, including inactive ones.
    Other authenticated users only see active departments.
    """

    serializer_class = DepartmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Administrators need all departments when managing assignments.
        if user.role == 'ADMIN':
            return Department.objects.all().order_by('name')

        # Other users should only see departments currently in operation.
        return Department.objects.filter(
            is_active=True
        ).order_by('name')

