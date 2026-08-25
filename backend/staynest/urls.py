from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # OpenAPI Schema & Docs
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),

    # REST API Domain Apps
    path('api/v1/accounts/', include('accounts.urls')),
    path('api/v1/locations/', include('locations.urls')),
    path('api/v1/properties/', include('properties.urls')),
    path('api/v1/bookings/', include('bookings.urls')),
    path('api/v1/chat/', include('chat.urls')),
    path('api/v1/payments/', include('payments.urls')),
    path('api/v1/reviews/', include('reviews.urls')),
    path('api/v1/recommendations/', include('recommendations.urls')),
    path('api/v1/analytics/', include('analytics.urls')),
    path('api/v1/fraud/', include('fraud.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
