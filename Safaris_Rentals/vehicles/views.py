from django.shortcuts import render
from django.db.models import Q
from django.shortcuts import get_object_or_404

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny

from .models import Vehicle
from .serializers import VehicleSerializer

from bookings.services import (
    validate_booking_dates,
    vehicle_availability,
    vehicle_not_blocked
)

from datetime import datetime, time
from django.utils import timezone

# Create your views here.

class VehicleAPIView(APIView):

    permission_classes=[AllowAny]

    def get(self, request, pk=None):

        if pk is not None:
            vehicle=get_object_or_404(
                Vehicle,
                pk=pk
            )

            serializer=VehicleSerializer(vehicle, context={"request": request})

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )

        vehicles=Vehicle.objects.filter(status="ACTIVE")

        search_query=request.query_params.get("search")

        if search_query:
            vehicles = vehicles.filter(
                Q(name__icontains=search_query) |
                Q(description__icontains=search_query)
            )

        vehicle_status = request.query_params.get("status")

        if vehicle_status:
            vehicles = vehicles.filter(
                status__iexact=vehicle_status
            )

        seating_capacity = request.query_params.get(
            "seating_capacity"
        )

        if seating_capacity:
            vehicles = vehicles.filter(
                seating_capacity=seating_capacity
            )

        serializer=VehicleSerializer(vehicles, many=True, context={"request":request})

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


class VehicleAvailabilityAPIView(APIView):

    permission_classes = [AllowAny]

    def get(self, request, pk):

        vehicle = get_object_or_404(Vehicle, pk=pk)

        if vehicle.status != "ACTIVE":

            return Response(
                {
                    "available": False,
                    "message": "This vehicle is not currently active"
                },
                status=status.HTTP_200_OK
            )

        pickup_date = request.query_params.get("pickup_date")
        return_date = request.query_params.get("return_date")

        if not pickup_date or not return_date:
            return Response(
                {
                    "available": False,
                    "message": "Pickup date and return date are required."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            pickup=datetime.combine(
                datetime.strptime(pickup_date, "%Y-%m-%d").date(),
                time.min
            )

            returning = datetime.combine(
                datetime.strptime(return_date, "%Y-%m-%d").date(),
                time.min
            )

            pickup_datetime = timezone.make_aware(pickup)
            return_datetime = timezone.make_aware(returning)

            validate_booking_dates(
                pickup_datetime,
                return_datetime
            )

            if not vehicle_not_blocked(
                vehicle,
                pickup_datetime.date(),
                return_datetime.date()
            ):
                return Response(
                    {
                        "available": False,
                        "message": "The vehicle is under maintenance."
                    },
                    status=status.HTTP_200_OK
                )

            if not vehicle_availability(
                vehicle,
                pickup_datetime,
                return_datetime
            ):
                return Response(
                    {
                        "available": False,
                        "message": "The vehicle is already booked for this period."
                    },
                    status=status.HTTP_200_OK
                )

            return Response(
                {
                    "available": True,
                    "message": "The vehicle is available for the selected dates."
                },
                status=status.HTTP_200_OK
            )

        except ValueError as error:
            return Response(
                {
                    "available": False,
                    "message": str(error)
                },
                status=status.HTTP_400_BAD_REQUEST
            )
