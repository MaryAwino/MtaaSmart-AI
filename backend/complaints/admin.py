
from django.contrib import admin
from .models import Complaint, ComplaintStatusHistory


# Display complaint status history inside the complaint details page
class ComplaintStatusHistoryInline(admin.TabularInline):

    model = ComplaintStatusHistory

    # Display existing history records without adding empty rows
    extra = 0

    # Keep the audit history protected from manual editing
    readonly_fields = (
        'previous_status',
        'new_status',
        'changed_by',
        'note',
        'created_at',
    )

    # Prevent administrators from deleting history records
    can_delete = False


# Customise how complaints are displayed and managed in Django Admin
@admin.register(Complaint)
class ComplaintAdmin(admin.ModelAdmin):

    # Show important complaint information in the list
    list_display = (
        'id',
        'title',
        'category',
        'status',
        'reported_by',
        'department',
        'ai_suggested_category',
        'ai_confidence',
        'created_at',
    )

    # Make the complaint title clickable
    list_display_links = ('title',)

    # Allow administrators to search complaints
    search_fields = (
        'title',
        'description',
        'location',
    )

    # Help administrators filter complaints
    list_filter = (
        'category',
        'status',
        'department',
        'created_at',
    )

    # Prevent automatic timestamps from being edited
    readonly_fields = (
        'created_at',
        'updated_at',
    )

    # Show status history within each complaint's details
    inlines = [ComplaintStatusHistoryInline]
