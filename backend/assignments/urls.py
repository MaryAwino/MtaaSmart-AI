
from django.urls import path

from .views import (
    AssignmentListCreateView,
    AssignmentDetailView,
    AssignmentCreateView,
)

# Defines the API endpoints for complaint assignments.
urlpatterns = [
    # List assignments available to the logged-in user.
    path(
        '',
        AssignmentListCreateView.as_view(),
        name='assignment-list'
    ),

    # Retrieve the details of one authorized assignment.
    path(
        '<int:pk>/',
        AssignmentDetailView.as_view(),
        name='assignment-detail'
    ),

    # Allow administrators to create new assignments.
    path(
        'create/',
        AssignmentCreateView.as_view(),
        name='assignment-create'
    ),
]
