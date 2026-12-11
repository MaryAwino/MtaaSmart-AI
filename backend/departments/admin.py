from django.contrib import admin
from .models import Department


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'department_type',
        'is_active',
        'created_at',
    )

    search_fields = ('name', 'description')

    list_filter = (
        'department_type',
        'is_active',
    )
