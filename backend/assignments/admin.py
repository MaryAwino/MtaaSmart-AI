from django.contrib import admin
from .models import Assignment


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):

    # Information displayed in the assignment list
    list_display = (
        'id',
        'complaint',
        'department',
        'assigned_to',
        'assigned_by',
        'status',
        'assigned_at',
        'due_date',
    )

    # Allow administrators to search assignments
    search_fields = (
        'complaint__title',
        'assigned_to__username',
        'assigned_by__username',
        'department__name',
    )

    # Allow filtering assignments
    list_filter = (
        'status',
        'department',
        'assigned_at',
    )

    # Display newest assignments first
    ordering = ('-assigned_at',)
