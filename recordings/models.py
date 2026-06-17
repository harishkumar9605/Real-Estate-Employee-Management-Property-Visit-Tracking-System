from django.db import models
from visits.models import Visit


class Recording(models.Model):

    visit = models.ForeignKey(Visit, on_delete=models.CASCADE)

    audio_file = models.FileField(upload_to='visit_recordings/')

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Recording - {self.visit.customer.name}"