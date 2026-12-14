
from django.db.models import Count, Q

from accounts.models import User
from assignments.models import Assignment
from complaints.models import Complaint
from departments.models import Department


def mtaasmart_dashboard(request):
    """
    Supplies live MtaaSmart AI statistics to the Django Admin homepage.
    """

    # Avoid running dashboard queries on unrelated pages.
    if request.path.rstrip("/") != "/admin":
        return {}

    # Count complaints by their current status.
    complaint_counts = Complaint.objects.aggregate(
        total=Count("id"),
        submitted=Count("id", filter=Q(status="SUBMITTED")),
        under_review=Count("id", filter=Q(status="UNDER_REVIEW")),
        assigned=Count("id", filter=Q(status="ASSIGNED")),
        in_progress=Count("id", filter=Q(status="IN_PROGRESS")),
        resolved=Count("id", filter=Q(status="RESOLVED")),
        closed=Count("id", filter=Q(status="CLOSED")),
        rejected=Count("id", filter=Q(status="REJECTED")),
        reopened=Count("id", filter=Q(status="REOPENED")),
    )

    # Count registered users according to their application roles.
    user_counts = User.objects.aggregate(
        total=Count("id"),
        citizens=Count("id", filter=Q(role="CITIZEN")),
        administrators=Count("id", filter=Q(role="ADMIN")),
        field_staff=Count("id", filter=Q(role="FIELD_STAFF")),
    )

    # Count assignments according to their current status.
    assignment_counts = Assignment.objects.aggregate(
        total=Count("id"),
        active=Count("id", filter=Q(status="ACTIVE")),
        completed=Count("id", filter=Q(status="COMPLETED")),
        cancelled=Count("id", filter=Q(status="CANCELLED")),
    )

    # Calculate pending complaints.
    pending_complaints = (
        complaint_counts["submitted"]
        + complaint_counts["under_review"]
        + complaint_counts["reopened"]
    )

    # Retrieve the five newest complaints.
    recent_complaints = (
        Complaint.objects
        .select_related("reported_by", "department")
        .order_by("-created_at")[:5]
    )

    # Retrieve department statistics.
    department_statistics = (
        Department.objects
        .annotate(
            complaint_count=Count(
                "assigned_complaints",
                distinct=True
            ),
            active_assignments=Count(
                "assignments",
                filter=Q(assignments__status="ACTIVE"),
                distinct=True
            ),
            completed_assignments=Count(
                "assignments",
                filter=Q(assignments__status="COMPLETED"),
                distinct=True
            ),
        )
        .order_by("-complaint_count")
    )

    # Return all dashboard statistics.
    return {
        "mtaasmart_complaints": complaint_counts,
        "mtaasmart_users": user_counts,
        "mtaasmart_assignments": assignment_counts,
        "mtaasmart_pending": pending_complaints,
        "mtaasmart_recent_complaints": recent_complaints,
        "mtaasmart_departments": department_statistics,
    }
