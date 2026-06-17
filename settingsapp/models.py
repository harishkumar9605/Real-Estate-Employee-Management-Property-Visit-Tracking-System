

from django.db import models

class CompanySettings(models.Model):
    company_name = models.CharField(max_length=200)
    company_email = models.EmailField()
    company_phone = models.CharField(max_length=20)
    company_address = models.TextField()

    whatsapp_notifications = models.BooleanField(default=True)
    email_notifications = models.BooleanField(default=True)

    dark_mode = models.BooleanField(default=False)

    def __str__(self):
        return self.company_name