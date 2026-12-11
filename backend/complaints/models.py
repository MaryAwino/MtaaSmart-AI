from django.conf import settings
from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator
from django.core.exceptions import ValidationError


# Limits uploaded complaint images to 5 MB
def validate_image_size(image):
    max_size = 5 * 1024 * 1024

    if image.size > max_size:
        raise ValidationError(
            'Image size must not exceed 5 MB.'
        )

# Main database model for community complaints
class Complaint(models.Model):

    # Predefined categories citizens can select when reporting problems
    class Category(models.TextChoices):
        ROADS = 'ROADS', 'Roads and Infrastructure'
        WASTE = 'WASTE', 'Waste Management'
        WATER = 'WATER', 'Water and Sanitation'
        DRAINAGE = 'DRAINAGE', 'Drainage and Sewerage'
        HEALTH = 'HEALTH', 'Public Health'
        LIGHTING = 'LIGHTING', 'Street Lighting and Electricity'
        ENVIRONMENT = 'ENVIRONMENT', 'Environment and Parks'
        OTHER = 'OTHER', 'Other'

    # Database fields start here, outside Category
    # Basic information describing the reported community problem    
    title = models.CharField(
    max_length=200,
    error_messages={
        'blank': 'Please provide a title for your complaint.'
    }
)

    description = models.TextField(
    error_messages={
        'blank': 'Please describe the community problem.'
    }
)

    # Category selected by the citizen during complaint submission   
    category = models.CharField(
        max_length=20,
        choices=Category.choices,
        default=Category.OTHER
    )

    # Optional photographic evidence uploaded by the citizen
    # Uploaded images must not exceed 5 MB
    image = models.ImageField(
        upload_to='complaint_images/',
        validators=[validate_image_size],
        blank=True,
        null=True
    )

    # Physical location and optional GPS coordinates of the complaint
    location = models.CharField(
    max_length=255,
    error_messages={
        'blank': 'Please provide the location of the problem.'
    }
)
    
    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        validators=[
            MinValueValidator(-90),
            MaxValueValidator(90)
        ],
        blank=True,
        null=True
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        validators=[
            MinValueValidator(-180),
            MaxValueValidator(180)
        ],
        blank=True,
        null=True
    )
    # User account of the citizen who submitted the complaint
    reported_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='complaints'
    )

    # AI-generated recommendations kept separate from citizen selections
    ai_suggested_category = models.CharField(
        max_length=20,
        choices=Category.choices,
        blank=True,
        null=True
    )

    # Confidence score indicating how certain the AI is about its prediction
    ai_confidence = models.DecimalField(
        max_digits=5,
        decimal_places=4,
        validators=[
            MinValueValidator(0),
            MaxValueValidator(1)
        ],
        blank=True,
        null=True
    )

    # Explanation of the AI's analysis and recommendation
    ai_analysis_notes = models.TextField(
        blank=True
    )

    # Department recommended by the AI system
    ai_suggested_department = models.ForeignKey(
        'departments.Department',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name='ai_suggested_complaints'
    )

        # AI category predicted from the uploaded complaint photograph
    ai_image_category = models.CharField(
        max_length=20,
        choices=Category.choices,
        blank=True,
        null=True
    )

    # Confidence score for the image-based AI prediction
    ai_image_confidence = models.DecimalField(
        max_digits=5,
        decimal_places=4,
        validators=[
            MinValueValidator(0),
            MaxValueValidator(1)
        ],
        blank=True,
        null=True
    )

    # Explanation of the image-based AI prediction
    ai_image_analysis_notes = models.TextField(
        blank=True
    )

    # Final department assignment approved by an administrator
    department = models.ForeignKey(
        'departments.Department',
        on_delete=models.PROTECT,
        blank=True,
        null=True,
        related_name='assigned_complaints'
    )


    # Available stages in the complaint resolution lifecycle
    class Status(models.TextChoices):
        SUBMITTED = 'SUBMITTED', 'Submitted'
        UNDER_REVIEW = 'UNDER_REVIEW', 'Under Review'
        ASSIGNED = 'ASSIGNED', 'Assigned'
        IN_PROGRESS = 'IN_PROGRESS', 'In Progress'
        RESOLVED = 'RESOLVED', 'Resolved'
        CLOSED = 'CLOSED', 'Closed'
        REJECTED = 'REJECTED', 'Rejected'
        REOPENED = 'REOPENED', 'Reopened'

    # Current status of the complaint
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.SUBMITTED
    ) 

    # Automatically records when the complaint is first submitted
    created_at = models.DateTimeField(
        auto_now_add=True
    )

    # Automatically records the most recent complaint update
    updated_at = models.DateTimeField(
        auto_now=True
    )

    # Displays the complaint title instead of a generic object name
    def __str__(self):
        return self.title


    def clean(self):
        # Ensure the complaint title is not empty or just spaces
        if not self.title or not self.title.strip():
            raise ValidationError({
                'title': 'Please provide a valid complaint title.'
            })

        # Ensure the complaint description contains meaningful text
        if not self.description or not self.description.strip():
            raise ValidationError({
                'description': 'Please describe the community problem.'
            })

        # Ensure the complaint location is not empty or just spaces
        if not self.location or not self.location.strip():
            raise ValidationError({
                'location': 'Please provide a valid problem location.'
            })

        # GPS coordinates must be provided together
        if (self.latitude is None) != (self.longitude is None):
            raise ValidationError(
                'Please provide both latitude and longitude, or leave both empty.'
            )


# Records the history of status changes for each complaint
class ComplaintStatusHistory(models.Model):

    # The complaint whose status is being recorded
    complaint = models.ForeignKey(
        Complaint,
        on_delete=models.CASCADE,
        related_name='status_history'
    )

    # The status before the change; blank for the initial record
    previous_status = models.CharField(
        max_length=20,
        choices=Complaint.Status.choices,
        blank=True
    )

    # The new status after the change
    new_status = models.CharField(
        max_length=20,
        choices=Complaint.Status.choices
    )

    # The administrator or staff member who made the change
    changed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='complaint_status_changes'
    )

    # Optional explanation for why the status was changed
    note = models.TextField(
        blank=True
    )

    # Automatically records when the status change occurred
    created_at = models.DateTimeField(
        auto_now_add=True
    )

    # Display the complaint and its new status in a readable format
    def __str__(self):
        return f"{self.complaint.title}: {self.new_status}"

    class Meta:
        # Display the most recent status changes first
        ordering = ['-created_at']
        verbose_name = 'Complaint Status History'
        verbose_name_plural = 'Complaint Status History'
