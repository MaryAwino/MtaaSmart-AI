
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):

    list_display = (
        'username',
        'email',
        'first_name',
        'last_name',
        'role',
        'phone_number',
        'is_staff',
    )

    fieldsets = UserAdmin.fieldsets + (
        ('MtaaSmart AI Information', {
            'fields': ('role', 'phone_number'),
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ('MtaaSmart AI Information', {
            'fields': ('role', 'phone_number'),
        }),
    )
