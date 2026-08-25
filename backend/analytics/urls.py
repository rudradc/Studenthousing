from django.urls import path
from .views import OwnerAnalyticsView, AdminAnalyticsView

urlpatterns = [
    path('owner/', OwnerAnalyticsView.as_view(), name='owner-analytics'),
    path('admin/', AdminAnalyticsView.as_view(), name='admin-analytics'),
]
