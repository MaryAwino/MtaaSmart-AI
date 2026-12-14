
"""
MtaaSmart AI - System Health Check

Checks whether Django and PostgreSQL are responding.
"""

from django.db import connection
from django.http import JsonResponse
from django.utils import timezone
from django.views.decorators.http import require_GET


@require_GET
def health_check(request):
    """
    Check Django API and PostgreSQL availability.
    """

    api_status = "healthy"
    database_status = "unavailable"

    try:
        # Test the PostgreSQL database connection.
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()

        database_status = "healthy"

    except Exception:
        # Avoid exposing internal database information.
        database_status = "unavailable"

    # Determine the overall system health.
    overall_status = (
        "healthy"
        if database_status == "healthy"
        else "degraded"
    )

    # Prepare the JSON response.
    response_data = {
        "status": overall_status,
        "api": api_status,
        "database": database_status,
        "checked_at": timezone.now().isoformat(),
    }

    # Return 503 if the database is unavailable.
    response_status = (
        200 if overall_status == "healthy" else 503
    )

    return JsonResponse(
        response_data,
        status=response_status
    )
