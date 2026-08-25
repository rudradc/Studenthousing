from rest_framework import serializers
from .models import Country, State, City, University

class UniversitySerializer(serializers.ModelSerializer):
    city_name = serializers.CharField(source='city.name', read_only=True)
    state_name = serializers.CharField(source='city.state.name', read_only=True)

    class Meta:
        model = University
        fields = '__all__'

class CitySerializer(serializers.ModelSerializer):
    universities = UniversitySerializer(many=True, read_only=True)

    class Meta:
        model = City
        fields = '__all__'

class StateSerializer(serializers.ModelSerializer):
    cities = CitySerializer(many=True, read_only=True)

    class Meta:
        model = State
        fields = '__all__'
