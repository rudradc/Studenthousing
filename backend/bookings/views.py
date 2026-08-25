import uuid
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import VisitSchedule, Booking, RentalAgreement
from .serializers import VisitScheduleSerializer, BookingSerializer

class VisitScheduleListCreateView(generics.ListCreateAPIView):
    serializer_class = VisitScheduleSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'OWNER':
            return VisitSchedule.objects.filter(property__owner=user).order_by('-created_at')
        return VisitSchedule.objects.filter(student=user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

class BookingListCreateView(generics.ListCreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'OWNER':
            return Booking.objects.filter(property__owner=user).order_by('-created_at')
        return Booking.objects.filter(student=user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

class BookingStatusUpdateView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        try:
            booking = Booking.objects.get(pk=pk)
        except Booking.DoesNotExist:
            return Response({'detail': 'Booking not found'}, status=status.HTTP_404_NOT_FOUND)

        new_status = request.data.get('status')
        if new_status:
            booking.status = new_status
            booking.save()
            
            if new_status == 'APPROVED' and not hasattr(booking, 'agreement'):
                RentalAgreement.objects.create(
                    booking=booking,
                    agreement_number=f"AGR-{uuid.uuid4().hex[:8].upper()}",
                    digital_signature_hash=f"SHA256-{uuid.uuid4().hex}",
                    pdf_url=f"https://staynest.com/agreements/AGR-{booking.id}.pdf"
                )

        return Response(BookingSerializer(booking).data)
