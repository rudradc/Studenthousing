from django.urls import path
from .views import AIRecommendationMatchView

urlpatterns = [
    path('matches/', AIRecommendationMatchView.as_view(), name='ai-matches'),
]
