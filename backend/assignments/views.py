from django.core.exceptions import ValidationError
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Assignment
from .serializers import AssignmentSerializer
from .services import create_assignment
from departments.models import Department
from accounts.models import User


class AssignmentListCreateView(generics.ListAPIView):
    """
    Lists assignments according to the logged-in user's role.

    Administrators can see all assignments.
    Field staff can only see assignments assigned to them.
    Citizens cannot access assignment records.
    """

    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        # Administrators need an overview of all assignments.
        if user.role == 'ADMIN':
            return Assignment.objects.select_related(
                'complaint',
                'department',
                'assigned_to',
                'assigned_by'
            ).order_by('-assigned_at')

        # Field staff should only see their own assignments.
        if user.role == 'FIELD_STAFF':
            return Assignment.objects.filter(
                assigned_to=user
            ).select_related(
                'complaint',
                'department',
                'assigned_to',
                'assigned_by'
            ).order_by('-assigned_at')

        # Citizens are not allowed to view assignment records.
        return Assignment.objects.none()


class AssignmentDetailView(generics.RetrieveAPIView):
    """
    Retrieves one assignment if the logged-in user is authorized.
    """

    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role == 'ADMIN':
            return Assignment.objects.all()

        if user.role == 'FIELD_STAFF':
            return Assignment.objects.filter(assigned_to=user)

        return Assignment.objects.none()


class AssignmentCreateView(APIView):
    """
    Allows administrators to assign complaints to field staff.

    The existing create_assignment service performs the actual
    business validation and creates related notifications.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Only administrators can create assignments.
        if request.user.role != 'ADMIN':
            return Response(
                {'detail': 'Only administrators can create assignments.'},
                status=status.HTTP_403_FORBIDDEN
            )

        # Extract the required IDs from the request.
        complaint_id = request.data.get('complaint')
        department_id = request.data.get('department')
        assigned_to_id = request.data.get('assigned_to')

        # Check that all required information was supplied.
        if not all([complaint_id, department_id, assigned_to_id]):
            return Response(
                {
                    'detail': (
                        'Complaint, department and assigned field staff '
                        'are required.'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Validate that the selected department exists.
        department = get_object_or_404(
            Department,
            pk=department_id
        )

        # Validate that the selected recipient exists and is field staff.
        assigned_to = get_object_or_404(
            User,
            pk=assigned_to_id,
            role=User.Role.FIELD_STAFF,
            is_active=True
        )

        try:
            # Reuse the existing tested assignment service.
            assignment = create_assignment(
                complaint_id=complaint_id,
                department=department,
                assigned_to=assigned_to,
                assigned_by=request.user,
                due_date=request.data.get('due_date'),
                notes=request.data.get('notes', '')
            )

        except (PermissionError, ValueError, ValidationError) as error:
            return Response(
                {'detail': str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Return the newly created assignment.
        serializer = AssignmentSerializer(assignment)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )
