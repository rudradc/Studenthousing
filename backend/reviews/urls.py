from django.urls import path
from .views import PropertyReviewListView

urlpatterns = [
    path('property/<int:property_id>/', PropertyReviewListView.as_view(), name='property-reviews'),
]
