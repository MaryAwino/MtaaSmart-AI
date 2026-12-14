
"""
Main URL configuration for the MtaaSmart AI backend.
"""

from django.contrib import admin
from django.urls import include, path

# SimpleJWT views provide token login and refresh endpoints.
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

# Access Django project settings.
from django.conf import settings

# Serve uploaded media files during development.
from django.conf.urls.static import static

# Import the system health-check view.
from config.views import health_check


urlpatterns = [
    # Django administration interface.
    path('admin/', admin.site.urls),

    # System health-check endpoint.
    path('health/', health_check, name='health-check'),

    # JWT authentication endpoints used by the React frontend.
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Complaint API endpoints.
    path('complaints/', include('complaints.urls')),

    # Notification API endpoints.
    path('notifications/', include('notifications.urls')),

    # Assignment API endpoints.
    path('assignments/', include('assignments.urls')),

    # Department API endpoints.
    path('departments/', include('departments.urls')),

    # User API endpoints.
    path('users/', include('accounts.urls')),

    # Reports API endpoints.
    path('reports/', include('reports.urls')),
]


# Serve uploaded images during local development only.
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )
