from django.urls import path
from .views import VisitScheduleListCreateView, BookingListCreateView, BookingStatusUpdateView

urlpatterns = [
    path('visits/', VisitScheduleListCreateView.as_view(), name='visit-list-create'),
    path('', BookingListCreateView.as_view(), name='booking-list-create'),
    path('<int:pk>/status/', BookingStatusUpdateView.as_view(), name='booking-status-update'),
]
