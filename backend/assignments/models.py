from django.conf import settings
from django.db import models
from django.core.exceptions import ValidationError
from django.utils import timezone

# Stores department and field staff assignments for community complaints
class Assignment(models.Model):

    # Defines the possible states of an assignment
    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE', 'Active'
        COMPLETED = 'COMPLETED', 'Completed'
        CANCELLED = 'CANCELLED', 'Cancelled'


    # The complaint being assigned to a department and field staff member
    complaint = models.ForeignKey(
        'complaints.Complaint',
        on_delete=models.PROTECT,
        related_name='assignments'
    )

    # The department responsible for handling the complaint
    department = models.ForeignKey(
        'departments.Department',
        on_delete=models.PROTECT,
        related_name='assignments'
    )

        # The field staff member responsible for carrying out the work
    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='assigned_complaints',
        limit_choices_to={'role': 'FIELD_STAFF'}
    )

        # The administrator who created the assignment
    assigned_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='created_assignments',
        limit_choices_to={'role': 'ADMIN'}
    )

        # The date and time when the assignment was created
    assigned_at = models.DateTimeField(
        default=timezone.now
    )

    # The expected calendar date for completing the assigned work.
    # DateField avoids unnecessary time and timezone comparisons.
    due_date = models.DateField(
    blank=True,
    null=True
    )

        # Tracks the current state of this assignment
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.ACTIVE
    )

    # Additional instructions or information for the field staff member
    notes = models.TextField(
        blank=True
    )

        # Records when the assignment record was first created
    created_at = models.DateTimeField(
        auto_now_add=True
    )

    # Records whenever the assignment record is updated
    updated_at = models.DateTimeField(
        auto_now=True
    )

    # Displays assignment information in a readable format
    def __str__(self):
        return (
            f"{self.complaint.title} - "
            f"Assigned to {self.assigned_to.username}"
        )

    class Meta:
        # Display the newest assignments first
        ordering = ['-assigned_at']

        # Use a clear name in Django Admin
        verbose_name = 'Complaint Assignment'
        verbose_name_plural = 'Complaint Assignments'


    # Validates assignment information before it is saved
    def clean(self):

        # Only administrators can create assignments
        if self.assigned_by and self.assigned_by.role != 'ADMIN':
            raise ValidationError({
                'assigned_by': 'Only administrators can create assignments.'
            })

        # Only field staff can receive assignments
        if self.assigned_to and self.assigned_to.role != 'FIELD_STAFF':
            raise ValidationError({
                'assigned_to': 'Assignments can only be given to field staff.'
            })

        # The due date must not be earlier than the assignment's creation date.
        # Compare calendar dates because due_date is a DateField.
        if (
            self.due_date
            and self.assigned_at
            and self.due_date < self.assigned_at.date()
        ):
            raise ValidationError({
                'due_date': 'The due date cannot be earlier than the assignment date.'
            })

        # Prevent a complaint from having multiple active assignments
        if self.status == self.Status.ACTIVE and self.complaint_id:

            existing_active = Assignment.objects.filter(
                complaint_id=self.complaint_id,
                status=self.Status.ACTIVE
            ).exclude(pk=self.pk).exists()

            if existing_active:
                raise ValidationError({
                    'complaint': 'This complaint already has an active assignment.'
                })