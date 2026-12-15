
from django.urls import path

from .views import (
    ComplaintListCreateView,
    ComplaintDetailView,
    ComplaintStatusUpdateView,
    ComplaintAdminNoteView,
    CommunityHotspotAnalysisView,
)

# Defines the API endpoints for complaint operations.
urlpatterns = [
    # List complaints or submit a new complaint.
    path(
        '',
        ComplaintListCreateView.as_view(),
        name='complaint-list-create'
    ),

    # Retrieve the details of one complaint.
    path(
        '<int:pk>/',
        ComplaintDetailView.as_view(),
        name='complaint-detail'
    ),

    # Update the status of a complaint.
    path(
        '<int:pk>/status/',
        ComplaintStatusUpdateView.as_view(),
        name='complaint-status-update'
    ),

    # Add an administrator note without changing complaint status.
    path(
        '<int:pk>/note/',
        ComplaintAdminNoteView.as_view(),
        name='complaint-admin-note'
    ),

    # Provides AI-powered community hotspot analysis.

path(
    'hotspots/',
    CommunityHotspotAnalysisView.as_view(),
    name='community-hotspot-analysis'
),
]
