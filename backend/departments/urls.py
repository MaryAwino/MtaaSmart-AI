
from django.urls import path

from .views import DepartmentListView

# Department endpoints used by the frontend.
urlpatterns = [
    # List departments available to the logged-in user.
    path('', DepartmentListView.as_view(), name='department-list'),
]
