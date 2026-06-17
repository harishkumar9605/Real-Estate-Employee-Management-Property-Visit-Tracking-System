from django.db import models

class Property(models.Model):
    PROPERTY_TYPES = [
        ('Flat', 'Flat'),
        ('Shop', 'Shop'),
        ('Office', 'Office'),
        ('Plot', 'Plot'),
    ]

    STATUS_CHOICES = [
        ('Available', 'Available'),
        ('Booked', 'Booked'),
        ('Sold', 'Sold'),
    ]

    name = models.CharField(max_length=200)
    property_type = models.CharField(max_length=20, choices=PROPERTY_TYPES)
    address = models.TextField()
    price = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Available')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name