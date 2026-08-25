import uuid
from django.db import models
from accounts.models import User
from properties.models import Property

class VisitSchedule(models.Model):
    STATUS_CHOICES = [('PENDING', 'Pending'), ('CONFIRMED', 'Confirmed'), ('COMPLETED', 'Completed'), ('CANCELLED', 'Cancelled')]
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='scheduled_visits')
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='visits')
    scheduled_date = models.DateField()
    preferred_time_slot = models.CharField(max_length=50, default='10:00 AM - 12:00 PM')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Booking(models.Model):
    STATUS_CHOICES = [
        ('REQUESTED', 'Requested'),
        ('APPROVED', 'Approved by Owner'),
        ('REJECTED', 'Rejected'),
        ('PAID', 'Payment Completed'),
        ('CONFIRMED', 'Booking Confirmed'),
        ('CANCELLED', 'Cancelled')
    ]
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bookings')
    property = models.ForeignKey(Property, on_delete=models.CASCADE, related_name='bookings')
    move_in_date = models.DateField()
    duration_months = models.IntegerField(default=11)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    deposit_amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='REQUESTED')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class RentalAgreement(models.Model):
    booking = models.OneToOneField(Booking, on_delete=models.CASCADE, related_name='agreement')
    agreement_number = models.CharField(max_length=100, unique=True)
    digital_signature_hash = models.CharField(max_length=255)
    pdf_url = models.URLField()
    created_at = models.DateTimeField(auto_now_add=True)
