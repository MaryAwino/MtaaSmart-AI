
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    class Role(models.TextChoices):
        CITIZEN = 'CITIZEN', 'Citizen'
        ADMIN = 'ADMIN', 'Administrator'
        FIELD_STAFF = 'FIELD_STAFF', 'Field Staff'

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.CITIZEN
    )

    phone_number = models.CharField(
        max_length=20,
        blank=True
    )

    def __str__(self):
        return f"{self.username} ({self.role})"

