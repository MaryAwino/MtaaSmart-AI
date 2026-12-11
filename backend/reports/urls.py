
# Import Django's path function for defining API routes.
from django.urls import path

# Import the Reports dashboard API view.
from .views import ReportsDashboardView


# Define the URL patterns for the Reports application.
urlpatterns = [
    # Returns system-wide complaint statistics for administrators.
    path(
        '',
        ReportsDashboardView.as_view(),
        name='reports-dashboard'
    ),
]
