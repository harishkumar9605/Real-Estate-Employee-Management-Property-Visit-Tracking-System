from django.db import models
from accounts.models import CustomUser
from customers.models import Customer
from properties.models import Property

class Visit(models.Model):

    STATUS_CHOICES = [
        ('Scheduled', 'Scheduled'),
        ('Completed', 'Completed'),
        ('Cancelled', 'Cancelled'),
    ]

    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)

    employee = models.ForeignKey(CustomUser, on_delete=models.CASCADE)

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )

    visit_date = models.DateField()

    visit_time = models.TimeField()

    location = models.CharField(max_length=255)

    latitude = models.DecimalField(max_digits=9, decimal_places=6)

    longitude = models.DecimalField(max_digits=9, decimal_places=6)

    notes = models.TextField(blank=True, null=True)

    selfie = models.ImageField(
        upload_to='visit_selfies/',
        blank=True,
        null=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Scheduled'
    )

    check_in_time = models.DateTimeField(
        null=True,
        blank=True
    )

    check_out_time = models.DateTimeField(
        null=True,
        blank=True
    )

    audio_recording = models.FileField(
    upload_to='visit_audio/',
    blank=True,
    null=True
)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer.name} - {self.visit_date}"