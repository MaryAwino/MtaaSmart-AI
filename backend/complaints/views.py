
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Complaint, ComplaintStatusHistory
from .serializers import ComplaintSerializer
from .services import submit_complaint, change_complaint_status
# Support JSON requests and uploaded image files.
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
# Import the assignment model for field-staff access filtering.
from assignments.models import Assignment

# Import community hotspot analysis and nearby complaint detection.
from .hotspot_services.hotspot_detection import (
    analyse_community_hotspots,
    find_nearby_unresolved_complaints
)

class ComplaintListCreateView(generics.ListCreateAPIView):
    """
    Lists complaints and allows authenticated citizens to submit them.

    Administrators can view all complaints.
    Field staff can view complaints assigned to them.
    Citizens can only view complaints they reported.
    """

    serializer_class = ComplaintSerializer
    permission_classes = [IsAuthenticated]

    # Accept normal JSON requests and multipart image uploads.
    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser
    ]

    def get_queryset(self):
        user = self.request.user

        # Administrators need visibility across the whole system.
        if user.role == 'ADMIN':
            return Complaint.objects.select_related(
                'reported_by', 'department'
            ).prefetch_related('status_history').order_by('-created_at')

        # Field staff should only see complaints assigned to them.
        if user.role == 'FIELD_STAFF':
            return Complaint.objects.filter(
                assignments__assigned_to=user,
                assignments__status='ACTIVE'
            ).select_related(
                'reported_by', 'department'
            ).prefetch_related('status_history').distinct().order_by('-created_at')

        # Citizens can only see their own submitted complaints.
        return Complaint.objects.filter(
            reported_by=user
        ).select_related(
            'reported_by', 'department'
        ).prefetch_related('status_history').order_by('-created_at')

    def create(self, request, *args, **kwargs):
        # Only citizens are allowed to submit new complaints.
        if request.user.role != 'CITIZEN':
            return Response(
                {'detail': 'Only citizens can submit complaints.'},
                status=status.HTTP_403_FORBIDDEN
            )

        # Validate the incoming complaint information.
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        # Use the existing service to create the complaint,
        # record its initial history and notify the citizen.
        complaint = submit_complaint(
            title=serializer.validated_data['title'],
            description=serializer.validated_data['description'],
            category=serializer.validated_data['category'],
            location=serializer.validated_data['location'],
            reported_by=request.user,
            image=serializer.validated_data.get('image'),
            latitude=serializer.validated_data.get('latitude'),
            longitude=serializer.validated_data.get('longitude')
        )

        # Return the newly created complaint.
        output_serializer = self.get_serializer(complaint)

        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED
        )


class ComplaintDetailView(generics.RetrieveAPIView):
    """
    Returns the details of a complaint.

    Access is restricted by the same queryset rules as the list endpoint.
    """

    serializer_class = ComplaintSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.role == 'ADMIN':
            return Complaint.objects.all()

        if user.role == 'FIELD_STAFF':
            # Allow field staff to view complaints linked to any of their
            # assignments, including active, completed and cancelled assignments.
            # This preserves access to their assignment history.
            return Complaint.objects.filter(
                assignments__assigned_to=user
            ).distinct()

        return Complaint.objects.filter(reported_by=user)


class ComplaintStatusUpdateView(APIView):
    """
    Allows authorized administrators and assigned field staff
    to update complaint status through the existing business service.
    """

    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        # Only accept the requested new status and an optional explanation.
        new_status = request.data.get('status')
        note = request.data.get('note', '')

        if not new_status:
            return Response(
                {'detail': 'A new complaint status is required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Retrieve the complaint only if it is visible to this user.
        if request.user.role == 'ADMIN':
            complaint = get_object_or_404(Complaint, pk=pk)

        elif request.user.role == 'FIELD_STAFF':
            complaint = get_object_or_404(
                Complaint,
                pk=pk,
                assignments__assigned_to=request.user,
                assignments__status='ACTIVE'
            )

        else:
            return Response(
                {'detail': 'You are not allowed to update complaint status.'},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            # Reuse the tested service so permissions, allowed transitions,
            # status history and notifications remain consistent.
            complaint = change_complaint_status(
                complaint_id=complaint.id,
                new_status=new_status,
                changed_by=request.user,
                note=note
            )

        except (PermissionError, ValueError) as error:
            return Response(
                {'detail': str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Return the updated complaint information.
        return Response(
            ComplaintSerializer(complaint).data,
            status=status.HTTP_200_OK
        )



# Allows administrators to add notes without changing complaint status.
class ComplaintAdminNoteView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        # Only administrators can add administrator notes.
        if request.user.role != 'ADMIN':
            return Response(
                {'detail': 'Only administrators can add these notes.'},
                status=status.HTTP_403_FORBIDDEN
            )

        # Retrieve the complaint or return 404 if it does not exist.
        complaint = get_object_or_404(Complaint, pk=pk)

        # Read and validate the note supplied by the administrator.
        note = request.data.get('note', '').strip()

        if not note:
            return Response(
                {'detail': 'Please enter a note before submitting.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Record the note while keeping the complaint status unchanged.
        ComplaintStatusHistory.objects.create(
            complaint=complaint,
            previous_status=complaint.status,
            new_status=complaint.status,
            changed_by=request.user,
            note=note
        )

        # Return the updated complaint, including its status history.
        complaint.refresh_from_db()

        return Response(
            ComplaintSerializer(complaint).data,
            status=status.HTTP_200_OK
        )


class CommunityHotspotAnalysisView(APIView):
    """
    Provides community hotspot analysis to administrators
    and restricted hotspot analysis to field staff.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        """
        Provide full hotspot analysis to administrators
        and restricted analysis to field staff.
        """

        user = request.user

        # Administrators can analyse all community complaints.
        if user.role == 'ADMIN':
            complaints = Complaint.objects.all()
            analysis = analyse_community_hotspots(complaints)

        # Field staff receive analysis based on their own active assignments.
        elif user.role == 'FIELD_STAFF':
            # Retrieve only assignments belonging to the logged-in staff member.
            active_assignments = Assignment.objects.filter(
                assigned_to=user,
                status=Assignment.Status.ACTIVE
            ).select_related('complaint')

            # Retrieve complaints linked to the staff member's active assignments.
            assigned_complaints = Complaint.objects.filter(
                assignments__in=active_assignments
            ).distinct()

            # Analyse the staff member's assigned work for geographical hotspots.
            analysis = analyse_community_hotspots(assigned_complaints)

            # Analyse all community complaints separately to identify recurring locations.
            # This provides community awareness without exposing private assignment details.
            community_analysis = analyse_community_hotspots(
                Complaint.objects.all()
            )

            # Replace recurring locations with the community-wide results.
            analysis['recurring_locations'] = community_analysis['recurring_locations']

            # Find nearby unresolved complaints as a separate read-only result.
            nearby_analysis = find_nearby_unresolved_complaints(
                active_assignments
            )

            # Add nearby complaint information to the API response.
            analysis['nearby_unresolved_reports'] = nearby_analysis

        # Citizens cannot access staff or administrator hotspot analysis.
        else:
            return Response(
                {
                    'detail': (
                        'You are not authorised to access community hotspot analysis.'
                    )
                },
                status=status.HTTP_403_FORBIDDEN
            )

        return Response(
            analysis,
            status=status.HTTP_200_OK
        )
