from rest_framework import serializers
from .models import VisitSchedule, Booking, RentalAgreement
from properties.serializers import PropertySerializer
from accounts.serializers import UserSerializer

class VisitScheduleSerializer(serializers.ModelSerializer):
    student_details = UserSerializer(source='student', read_only=True)
    property_details = PropertySerializer(source='property', read_only=True)

    class Meta:
        model = VisitSchedule
        fields = '__all__'
        read_only_fields = ('student',)

class BookingSerializer(serializers.ModelSerializer):
    student_details = UserSerializer(source='student', read_only=True)
    property_details = PropertySerializer(source='property', read_only=True)

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ('student',)
