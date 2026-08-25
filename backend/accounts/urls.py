from django.urls import path
from .views import RegisterView, LoginView, UserProfileView, KYCListCreateView, KYCStatusUpdateView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('me/', UserProfileView.as_view(), name='user-profile'),
    path('kyc/', KYCListCreateView.as_view(), name='kyc-list-create'),
    path('kyc/<int:pk>/status/', KYCStatusUpdateView.as_view(), name='kyc-status-update'),
]
