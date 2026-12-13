
from rest_framework import serializers

from .models import Complaint, ComplaintStatusHistory


class ComplaintStatusHistorySerializer(serializers.ModelSerializer):
    """
    Converts complaint status history records into JSON.

    This allows the frontend to display an audit trail
    of changes made to each complaint.
    """

    changed_by_username = serializers.CharField(
        source='changed_by.username',
        read_only=True,
        default=None
    )

    class Meta:
        model = ComplaintStatusHistory
        fields = [
            'id',
            'previous_status',
            'new_status',
            'changed_by_username',
            'note',
            'created_at',
        ]
        read_only_fields = fields


class ComplaintSerializer(serializers.ModelSerializer):
    """
    Converts complaint records into JSON for the frontend.

    Related usernames, department names and readable status labels
    make complaint information easier to display in dashboard tables.
    """

    reported_by_username = serializers.CharField(
        source='reported_by.username',
        read_only=True
    )

    department_name = serializers.CharField(
        source='department.name',
        read_only=True,
        allow_null=True
    )

    # Return the AI-recommended department's readable name.
    # This prevents the frontend from displaying only its database ID.
    ai_suggested_department_name = serializers.CharField(
        source='ai_suggested_department.name',
        read_only=True,
        allow_null=True
    )

    status_label = serializers.CharField(
        source='get_status_display',
        read_only=True
    )

    status_history = ComplaintStatusHistorySerializer(
        many=True,
        read_only=True
    )

    # Return duplicate detection results after complaint submission.
    duplicate_analysis = serializers.SerializerMethodField()

    class Meta:
        model = Complaint

        fields = [
            'id',
            'title',
            'description',
            'category',
            'image',
            'location',
            'latitude',
            'longitude',
            'reported_by',
            'reported_by_username',
            'department',
            'department_name',
            'status',
            'status_label',
            'ai_suggested_category',
            'ai_confidence',
            'ai_analysis_notes',
            'ai_suggested_department',
            'ai_suggested_department_name',
            'ai_image_category',
            'ai_image_confidence',
            'ai_image_analysis_notes',
            'duplicate_analysis',
            'created_at',
            'updated_at',
            'status_history',
        ]

        # These values are controlled by backend services,
        # not directly by the frontend.
        read_only_fields = [
            'id',
            'reported_by',
            'department',
            'status',
            'ai_suggested_category',
            'ai_confidence',
            'ai_analysis_notes',
            'ai_suggested_department',
            'ai_suggested_department_name',
            'ai_image_category',
            'ai_image_confidence',
            'ai_image_analysis_notes',
            'duplicate_analysis',
            'created_at',
            'updated_at',
            'status_history',
        ]

    # Retrieve duplicate analysis attached during complaint submission.
    def get_duplicate_analysis(self, obj):
        return getattr(obj, "duplicate_analysis", None)

