
from rest_framework import serializers

from .models import Assignment


class AssignmentSerializer(serializers.ModelSerializer):
    """
    Converts assignment records into JSON for the frontend.

    Related names make it easier for administrators to see
    which complaint, department and field staff member are involved.
    """

    complaint_title = serializers.CharField(
        source='complaint.title',
        read_only=True
    )

    department_name = serializers.CharField(
        source='department.name',
        read_only=True
    )

    assigned_to_username = serializers.CharField(
        source='assigned_to.username',
        read_only=True
    )

    assigned_by_username = serializers.CharField(
        source='assigned_by.username',
        read_only=True
    )

    status_label = serializers.CharField(
        source='get_status_display',
        read_only=True
    )

    class Meta:
        model = Assignment

        fields = [
            'id',
            'complaint',
            'complaint_title',
            'department',
            'department_name',
            'assigned_to',
            'assigned_to_username',
            'assigned_by',
            'assigned_by_username',
            'assigned_at',
            'due_date',
            'status',
            'status_label',
            'notes',
            'created_at',
            'updated_at',
        ]

        # Assignment creation and status changes must go through
        # the existing backend business logic.
        read_only_fields = [
            'id',
            'assigned_by',
            'assigned_at',
            'status',
            'created_at',
            'updated_at',
        ]
