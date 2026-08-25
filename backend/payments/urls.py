from django.urls import path
from .views import InitiatePaymentView, ConfirmPaymentView

urlpatterns = [
    path('initiate/', InitiatePaymentView.as_view(), name='payment-initiate'),
    path('confirm/', ConfirmPaymentView.as_view(), name='payment-confirm'),
]
