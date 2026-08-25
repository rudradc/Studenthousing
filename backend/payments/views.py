import uuid
from rest_framework import serializers, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Payment, PaymentLedger
from bookings.models import Booking

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'

class InitiatePaymentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        booking_id = request.data.get('booking_id')
        gateway = request.data.get('gateway', 'RAZORPAY')
        try:
            booking = Booking.objects.get(pk=booking_id)
        except Booking.DoesNotExist:
            return Response({'detail': 'Booking not found'}, status=status.HTTP_404_NOT_FOUND)

        tx_id = f"TX-{gateway[:3]}-{uuid.uuid4().hex[:10].upper()}"
        payment = Payment.objects.create(
            booking=booking,
            amount=booking.deposit_amount + booking.total_amount,
            gateway=gateway,
            transaction_id=tx_id,
            status='PENDING'
        )

        PaymentLedger.objects.create(
            payment=payment,
            event_type='PAYMENT_INITIATED',
            payload={'gateway': gateway, 'amount': float(payment.amount)}
        )

        return Response({
            'payment_id': payment.id,
            'transaction_id': tx_id,
            'amount': float(payment.amount),
            'currency': payment.currency,
            'gateway': gateway,
            'checkout_url': f"/checkout/pay/{tx_id}"
        })

class ConfirmPaymentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        payment_id = request.data.get('payment_id')
        try:
            payment = Payment.objects.get(pk=payment_id)
        except Payment.DoesNotExist:
            return Response({'detail': 'Payment not found'}, status=status.HTTP_404_NOT_FOUND)

        payment.status = 'SUCCESS'
        payment.save()

        # Update Booking Status
        payment.booking.status = 'PAID'
        payment.booking.save()

        PaymentLedger.objects.create(
            payment=payment,
            event_type='PAYMENT_SUCCESS_WEBHOOK',
            payload={'verified': True}
        )

        return Response({'status': 'SUCCESS', 'message': 'Payment processed successfully', 'booking_id': payment.booking.id})
