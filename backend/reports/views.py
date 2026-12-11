
# Import Django ORM tools for calculating grouped statistics.
from django.db.models import Count

# Import date utilities for validating report date filters.
from datetime import datetime, time, timedelta

# Import timezone utilities for timezone-aware date filtering.
from django.utils import timezone


# Groups complaint submission dates by calendar month.
from django.db.models.functions import TruncMonth

# Import REST framework tools for creating a read-only API.
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

# Import the existing Complaint model.
from complaints.models import Complaint


class ReportsDashboardView(APIView):
    """
    Provides overall complaint statistics for the MtaaSmart
    administrator Reports dashboard.

    All statistics are calculated from existing complaint records.
    No duplicate reporting data is stored in the database.
    """

    # Only authenticated users may access this endpoint.
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Reports contain system-wide information.
        # Restrict access to administrators.
        if request.user.role != 'ADMIN':
            return Response(
                {'detail': 'Only administrators can access reports.'},
                status=403
            )

        # Retrieve all complaints for system-wide reporting.
        complaints = Complaint.objects.all()

        # Read the optional start and end dates from the URL.
        start_date = request.query_params.get('start_date')
        end_date = request.query_params.get('end_date')
        parsed_start_date = None
        parsed_end_date = None

        # Apply the start date if the administrator selected one.
        if start_date:
            try:
                # Convert the supplied date into a Python date object.
                parsed_start_date = datetime.strptime(
                    start_date, '%Y-%m-%d'
                ).date()

                # Include complaints submitted from the beginning of that day.
                start_datetime = timezone.make_aware(
                    datetime.combine(parsed_start_date, time.min)
                )

                complaints = complaints.filter(
                    created_at__gte=start_datetime
                )

            except ValueError:
                return Response(
                    {'detail': 'Invalid start_date. Use YYYY-MM-DD.'},
                    status=400
                )

        # Apply the end date if the administrator selected one.
        if end_date:
            try:
                # Convert the supplied date into a Python date object.
                parsed_end_date = datetime.strptime(
                    end_date, '%Y-%m-%d'
                ).date()

                # Calculate the beginning of the following day.
                next_day = parsed_end_date + timedelta(days=1)

                end_datetime = timezone.make_aware(
                    datetime.combine(next_day, time.min)
                )

                # Include every complaint submitted on the selected end date.
                complaints = complaints.filter(
                    created_at__lt=end_datetime
                )

            except ValueError:
                return Response(
                    {'detail': 'Invalid end_date. Use YYYY-MM-DD.'},
                    status=400
                )

        # Reject a date range where the start date is after the end date.
        if parsed_start_date and parsed_end_date:
            if parsed_start_date > parsed_end_date:
                return Response(
                    {'detail': 'start_date cannot be later than end_date.'},
                    status=400
                )

        # Calculate the total number of complaints.
        total_complaints = complaints.count()

        # Group complaints by the month they were submitted.
        monthly_data = complaints.annotate(
            month=TruncMonth('created_at')
        ).values(
            'month'
        ).annotate(
            total=Count('id')
        ).order_by('month')

        # Count complaints currently in each status.
        status_data = complaints.values(
            'status'
        ).annotate(
            total=Count('id')
        ).order_by('status')

        # Count complaints in each citizen-selected category.
        category_data = complaints.values(
            'category'
        ).annotate(
            total=Count('id')
        ).order_by('category')

        # Count complaints assigned to each department.
        department_data = complaints.filter(
            department__isnull=False
        ).values(
            'department__name'
        ).annotate(
            total=Count('id')
        ).order_by('department__name')

        # Resolved and closed complaints are considered resolved.
        resolved_complaints = complaints.filter(
            status__in=[
                Complaint.Status.RESOLVED,
                Complaint.Status.CLOSED
            ]
        ).count()

        # Calculate the number of complaints not yet resolved.
        unresolved_complaints = total_complaints - resolved_complaints

        # Count complaints that have AI classification results.
        ai_classified_complaints = complaints.filter(
            ai_suggested_category__isnull=False
        ).exclude(
            ai_suggested_category=''
        ).count()

        # Count complaints with available AI confidence scores.
        ai_confidence_available = complaints.filter(
            ai_confidence__isnull=False
        ).count()

        # Return the reporting data to the React frontend.
        return Response({
            'total_complaints': total_complaints,
            'resolved_complaints': resolved_complaints,
            'unresolved_complaints': unresolved_complaints,
            'ai_classified_complaints': ai_classified_complaints,
            'ai_confidence_available': ai_confidence_available,
            'status_breakdown': list(status_data),
            'category_breakdown': list(category_data),
            'department_breakdown': list(department_data),
            'monthly_trend': list(monthly_data),
        })
