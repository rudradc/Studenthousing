from django.urls import path
from .views import UniversityListView, CityListView

urlpatterns = [
    path('universities/', UniversityListView.as_view(), name='university-list'),
    path('cities/', CityListView.as_view(), name='city-list'),
]
