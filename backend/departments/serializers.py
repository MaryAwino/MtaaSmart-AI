
from rest_framework import serializers

from .models import Department


class DepartmentSerializer(serializers.ModelSerializer):
    """
    Converts department records into JSON for the frontend.

    This allows administrators to view department information
    and identify which departments are available for assignments.
    """

    class Meta:
        model = Department

        # Fields needed to display and manage departments.
        fields = [
            'id',
            'department_type',
            'name',
            'description',
            'is_active',
            'created_at',
        ]

        # The database generates the ID and creation timestamp.
        read_only_fields = [
            'id',
            'created_at',
        ]
