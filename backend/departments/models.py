from django.db import models


class Department(models.Model):

    class DepartmentType(models.TextChoices):
        ROADS = 'ROADS', 'Roads and Infrastructure'
        WASTE = 'WASTE', 'Waste Management'
        WATER = 'WATER', 'Water and Sanitation'
        DRAINAGE = 'DRAINAGE', 'Drainage and Sewerage'
        HEALTH = 'HEALTH', 'Public Health'
        LIGHTING = 'LIGHTING', 'Street Lighting and Electricity'
        ENVIRONMENT = 'ENVIRONMENT', 'Environment and Parks'
        OTHER = 'OTHER', 'Other'

    department_type = models.CharField(
        max_length=20,
        choices=DepartmentType.choices
    )

    name = models.CharField(
        max_length=150,
        unique=True
    )

    description = models.TextField(
        blank=True
    )

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.name