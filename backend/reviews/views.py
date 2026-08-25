from rest_framework import serializers, generics, permissions, status
from rest_framework.response import Response
from .models import Review
from properties.models import Property

class ReviewSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.username', read_only=True)
    student_avatar = serializers.CharField(source='student.avatar', read_only=True)

    class Meta:
        model = Review
        fields = '__all__'
        read_only_fields = ('student', 'is_moderated', 'status')

class PropertyReviewListView(generics.ListCreateAPIView):
    serializer_class = ReviewSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        property_id = self.kwargs.get('property_id')
        return Review.objects.filter(property_id=property_id, status='APPROVED').order_by('-created_at')

    def perform_create(self, serializer):
        property_id = self.kwargs.get('property_id')
        prop = Property.objects.get(pk=property_id)
        review = serializer.save(student=self.request.user, property=prop)
        
        reviews = prop.reviews.filter(status='APPROVED')
        if reviews.exists():
            avg = sum(r.rating for r in reviews) / float(reviews.count())
            prop.rating_avg = round(avg, 1)
            prop.reviews_count = reviews.count()
            prop.save()
