from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    class Role(models.TextChoices):
        STUDENT = 'STUDENT', 'Student'
        OWNER = 'OWNER', 'Property Owner'
        ADMIN = 'ADMIN', 'Platform Admin'

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.STUDENT)
    phone = models.CharField(max_length=20, blank=True, null=True)
    bio = models.TextField(blank=True, null=True)
    avatar = models.URLField(blank=True, null=True, default='https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150')
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.username} ({self.role})"

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    university_name = models.CharField(max_length=255, blank=True, null=True)
    gender = models.CharField(max_length=10, choices=[('MALE', 'Male'), ('FEMALE', 'Female'), ('OTHER', 'Other')], default='MALE')
    budget_min = models.DecimalField(max_digits=10, decimal_places=2, default=3000)
    budget_max = models.DecimalField(max_digits=10, decimal_places=2, default=25000)
    preferred_room_type = models.CharField(max_length=50, default='PG')
    preferred_amenities = models.JSONField(default=list, blank=True)

    def __str__(self):
        return f"Profile of {self.user.username}"

class KYCVerification(models.Model):
    STATUS_CHOICES = [('PENDING', 'Pending'), ('APPROVED', 'Approved'), ('REJECTED', 'Rejected')]
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='kyc_documents')
    id_type = models.CharField(max_length=50, default='Aadhaar / National ID')
    document_number = models.CharField(max_length=100)
    document_url = models.URLField(default='https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    admin_notes = models.TextField(blank=True, null=True)
    submitted_at = models.DateTimeField(auto_now_add=True)

class OTPVerification(models.Model):
    phone = models.CharField(max_length=20)
    otp_code = models.CharField(max_length=6)
    created_at = models.DateTimeField(auto_now_add=True)
    is_used = models.BooleanField(default=False)
