from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q
from .models import Property, Favorite
from .serializers import PropertySerializer, PropertyCreateUpdateSerializer

class PropertyListView(generics.ListCreateAPIView):
    serializer_class = PropertySerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = Property.objects.all().order_by('-created_at')
        
        city_id = self.request.query_params.get('city')
        university_id = self.request.query_params.get('university')
        property_type = self.request.query_params.get('property_type')
        gender_policy = self.request.query_params.get('gender_policy')
        max_rent = self.request.query_params.get('max_rent')
        max_distance = self.request.query_params.get('max_distance')
        search_term = self.request.query_params.get('search')
        status_param = self.request.query_params.get('status')
        owner_id = self.request.query_params.get('owner')

        if owner_id:
            queryset = queryset.filter(owner_id=owner_id)
        elif not status_param:
            queryset = queryset.filter(status='APPROVED')
        elif status_param and self.request.user.is_authenticated and self.request.user.role == 'ADMIN':
            queryset = queryset.filter(status=status_param)

        if city_id:
            queryset = queryset.filter(city_id=city_id)
        if university_id:
            queryset = queryset.filter(university_id=university_id)
        if property_type:
            queryset = queryset.filter(property_type=property_type)
        if gender_policy and gender_policy != 'ANY':
            queryset = queryset.filter(Q(gender_policy=gender_policy) | Q(gender_policy='ANY'))
        if max_rent:
            queryset = queryset.filter(rent_per_month__lte=max_rent)
        if max_distance:
            queryset = queryset.filter(distance_to_university_km__lte=max_distance)
        if search_term:
            queryset = queryset.filter(
                Q(title__icontains=search_term) |
                Q(description__icontains=search_term) |
                Q(address__icontains=search_term)
            )

        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user, status='PENDING')

class PropertyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [permissions.AllowAny]

class FavoriteToggleView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, pk):
        try:
            prop = Property.objects.get(pk=pk)
        except Property.DoesNotExist:
            return Response({'detail': 'Property not found'}, status=status.HTTP_404_NOT_FOUND)
        
        fav, created = Favorite.objects.get_or_create(student=request.user, property=prop)
        if not created:
            fav.delete()
            return Response({'favorited': False})
        return Response({'favorited': True})

class FavoriteListView(generics.ListAPIView):
    serializer_class = PropertySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        fav_prop_ids = Favorite.objects.filter(student=self.request.user).values_list('property_id', flat=True)
        return Property.objects.filter(id__in=fav_prop_ids)
