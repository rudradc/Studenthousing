from django.db import models
from accounts.models import User
from locations.models import City, University

class Amenity(models.Model):
    name = models.CharField(max_length=100)
    icon = models.CharField(max_length=50, default='wifi')
    category = models.CharField(max_length=50, default='BASIC')

    def __str__(self):
        return self.name

class Property(models.Model):
    class PropertyType(models.TextChoices):
        PG = 'PG', 'Paying Guest (PG)'
        HOSTEL = 'HOSTEL', 'Hostel'
        FLAT = 'FLAT', 'Flat / Apartment'
        SHARED = 'SHARED', 'Shared Room'

    class Status(models.TextChoices):
        DRAFT = 'DRAFT', 'Draft'
        PENDING = 'PENDING', 'Pending Moderation'
        APPROVED = 'APPROVED', 'Approved & Live'
        REJECTED = 'REJECTED', 'Rejected'

    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='properties')
    title = models.CharField(max_length=255)
    description = models.TextField()
    property_type = models.CharField(max_length=20, choices=PropertyType.choices, default=PropertyType.PG)
    gender_policy = models.CharField(max_length=20, choices=[('BOYS', 'Boys Only'), ('GIRLS', 'Girls Only'), ('ANY', 'Co-ed / Any')], default='ANY')
    furnishing = models.CharField(max_length=20, choices=[('FULLY', 'Fully Furnished'), ('SEMI', 'Semi-Furnished'), ('UNFURNISHED', 'Unfurnished')], default='FULLY')
    
    address = models.TextField()
    city = models.ForeignKey(City, on_delete=models.SET_NULL, null=True, related_name='properties')
    university = models.ForeignKey(University, on_delete=models.SET_NULL, null=True, related_name='properties')
    distance_to_university_km = models.FloatField(default=1.2)
    latitude = models.FloatField(default=0.0)
    longitude = models.FloatField(default=0.0)

    rent_per_month = models.DecimalField(max_digits=10, decimal_places=2)
    security_deposit = models.DecimalField(max_digits=10, decimal_places=2, default=5000)

    food_included = models.BooleanField(default=True)
    ac_available = models.BooleanField(default=True)
    wifi_available = models.BooleanField(default=True)
    laundry_available = models.BooleanField(default=True)
    parking_available = models.BooleanField(default=False)

    available_beds = models.IntegerField(default=2)
    total_beds = models.IntegerField(default=4)

    amenities = models.ManyToManyField(Amenity, blank=True, related_name='properties')
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.APPROVED)
    is_featured = models.BooleanField(default=False)

    rating_avg = models.FloatField(default=4.8)
    reviews_count = models.IntegerField(default=12)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.title} - {self.rent_per_month}/mo"

class PropertyMedia(models.Model):
    MEDIA_TYPES = [('IMAGE', 'Image'), ('VIDEO', 'Video'), ('TOUR360', '360 Virtual Tour')]
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='media')
    media_type = models.CharField(max_length=20, choices=MEDIA_TYPES, default='IMAGE')
    url = models.URLField()
    caption = models.CharField(max_length=255, blank=True, null=True)
    is_primary = models.BooleanField(default=False)

class Favorite(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='favorites')
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='favorited_by')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('student', 'property')
