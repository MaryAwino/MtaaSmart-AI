
from django.urls import path

from .views import UserListView, UserProfileView

# User account endpoints.
urlpatterns = [
    # Returns the currently authenticated user's profile.
    path('me/', UserProfileView.as_view(), name='user-profile'),

    # Lists all users (administrators only).
    path('', UserListView.as_view(), name='user-list'),
]


