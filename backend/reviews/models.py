from django.db import models
from accounts.models import User
from properties.models import Property

class Review(models.Model):
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='reviews')
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='reviews')
    rating = models.IntegerField(default=5)
    cleanliness_rating = models.IntegerField(default=5)
    amenities_rating = models.IntegerField(default=5)
    location_rating = models.IntegerField(default=5)
    landlord_rating = models.IntegerField(default=5)
    comment = models.TextField()
    is_moderated = models.BooleanField(default=True)
    status = models.CharField(max_length=20, default='APPROVED')
    created_at = models.DateTimeField(auto_now_add=True)
