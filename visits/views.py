from django.utils import timezone

from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from .models import Visit
from .serializers import VisitSerializer


class VisitListCreateView(generics.ListCreateAPIView):
    queryset = Visit.objects.all()
    serializer_class = VisitSerializer
    permission_classes = [IsAuthenticated]


class VisitDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Visit.objects.all()
    serializer_class = VisitSerializer
    permission_classes = [IsAuthenticated]


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def check_in(request, pk):
    try:
        visit = Visit.objects.get(pk=pk)

        visit.check_in_time = timezone.now()
        visit.save()

        return Response({
            "message": "Check In Successful",
            "check_in_time": visit.check_in_time
        })

    except Visit.DoesNotExist:
        return Response(
            {"error": "Visit not found"},
            status=404
        )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def check_out(request, pk):
    try:
        visit = Visit.objects.get(pk=pk)

        visit.check_out_time = timezone.now()
        visit.status = "Completed"
        visit.save()

        return Response({
            "message": "Check Out Successful",
            "check_out_time": visit.check_out_time
        })

    except Visit.DoesNotExist:
        return Response(
            {"error": "Visit not found"},
            status=404
        )