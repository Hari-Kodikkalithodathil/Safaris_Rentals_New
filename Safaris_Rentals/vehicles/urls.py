from django.urls import path
from .views import VehicleAPIView, VehicleAvailabilityAPIView

urlpatterns=[
    path('', VehicleAPIView.as_view(), name='vehicle-list'),

    path(
            '<int:pk>/availability/',
            VehicleAvailabilityAPIView.as_view(),
            name='vehicle-availability'
        ),

    path('<int:pk>/', VehicleAPIView.as_view(), name='vehicle-detail'),
]