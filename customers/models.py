from django.db import models
from employees.models import Employee

class Customer(models.Model):
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=15)

    status = models.CharField(
        max_length=50,
        default="Pending"
    )

    visit_started = models.BooleanField(default=False)

    visit_completed = models.BooleanField(default=False)

    selfie = models.ImageField(
        upload_to="selfies/",
        null=True,
        blank=True
    )

    audio_file = models.FileField(
        upload_to="recordings/",
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

class CustomerAssignment(models.Model):
    customer = models.ForeignKey(
        Customer,
        on_delete=models.CASCADE
    )

    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE
    )

    assigned_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer.name} -> {self.employee.name}"
    
