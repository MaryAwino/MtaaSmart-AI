from django.urls import path

from .views import (
    UserListView,
    UserProfileView,
    CitizenRegistrationView,
    EmployeeRegistrationView,
    UserUpdateView,
    AdminPasswordResetView,
)

# User account endpoints.
urlpatterns = [
    # Returns the currently authenticated user's profile.
    path('me/', UserProfileView.as_view(), name='user-profile'),

    # Lists all users (administrators only).
    path('', UserListView.as_view(), name='user-list'),

    # Public citizen registration.
    path(
        'register/',
        CitizenRegistrationView.as_view(),
        name='citizen-register'
    ),

    # Administrator-only employee registration.
    path(
        'create-employee/',
        EmployeeRegistrationView.as_view(),
        name='employee-register'
    ),

    # Administrator-only user account editing.
    path(
        '<int:pk>/',
        UserUpdateView.as_view(),
        name='user-update'
    ),

    # Administrator-only password reset.
    path(
        '<int:pk>/reset-password/',
        AdminPasswordResetView.as_view(),
        name='user-password-reset'
    ),
]