from django.urls import path
from .views import PropertyListView, PropertyDetailView, FavoriteToggleView, FavoriteListView

urlpatterns = [
    path('', PropertyListView.as_view(), name='property-list-create'),
    path('favorites/', FavoriteListView.as_view(), name='favorite-list'),
    path('<int:pk>/', PropertyDetailView.as_view(), name='property-detail'),
    path('<int:pk>/favorite/', FavoriteToggleView.as_view(), name='favorite-toggle'),
]
