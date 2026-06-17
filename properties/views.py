from rest_framework import generics

from .models import Property
from .serializers import PropertySerializer
from accounts.permissions import IsAdminOrInsideSales


class PropertyListCreateView(generics.ListCreateAPIView):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [IsAdminOrInsideSales]


class PropertyDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Property.objects.all()
    serializer_class = PropertySerializer
    permission_classes = [IsAdminOrInsideSales]