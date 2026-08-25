from rest_framework import serializers
from .models import Property, PropertyMedia, Amenity, Favorite
from locations.serializers import UniversitySerializer, CitySerializer
from accounts.serializers import UserSerializer

class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = '__all__'

class PropertyMediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyMedia
        fields = '__all__'

class PropertySerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)
    university_details = UniversitySerializer(source='university', read_only=True)
    city_details = CitySerializer(source='city', read_only=True)
    media = PropertyMediaSerializer(many=True, read_only=True)
    amenities = AmenitySerializer(many=True, read_only=True)
    is_favorited = serializers.SerializerMethodField()

    class Meta:
        model = Property
        fields = '__all__'

    def get_is_favorited(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return Favorite.objects.filter(student=request.user, property=obj).exists()
        return False

class PropertyCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Property
        fields = '__all__'
        read_only_fields = ('owner', 'status', 'rating_avg', 'reviews_count')
