from django.db import models

class Employee(models.Model):
    ROLE_CHOICES = [
        ('admin', 'Admin'),
        ('inside_sales', 'Inside Sales'),
        ('outside_sales', 'Outside Sales'),
        ('executive', 'Executive'),
    ]

    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    profile_picture = models.ImageField(
        upload_to="profiles/",
        null=True,
        blank=True
    )

    joining_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.name