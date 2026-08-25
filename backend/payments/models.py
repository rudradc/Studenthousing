from django.db import models
from bookings.models import Booking

class Payment(models.Model):
    GATEWAY_CHOICES = [('RAZORPAY', 'Razorpay'), ('STRIPE', 'Stripe')]
    STATUS_CHOICES = [('PENDING', 'Pending'), ('SUCCESS', 'Success'), ('FAILED', 'Failed')]

    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='payments')
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    currency = models.CharField(max_length=10, default='INR')
    gateway = models.CharField(max_length=20, choices=GATEWAY_CHOICES, default='RAZORPAY')
    transaction_id = models.CharField(max_length=100, unique=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='PENDING')
    created_at = models.DateTimeField(auto_now_add=True)

class PaymentLedger(models.Model):
    payment = models.ForeignKey(Payment, on_delete=models.CASCADE, related_name='ledger_entries')
    event_type = models.CharField(max_length=50)
    payload = models.JSONField(default=dict)
    timestamp = models.DateTimeField(auto_now_add=True)
