from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Customer, CustomerAssignment
from .serializers import (
    CustomerSerializer,
    CustomerAssignmentSerializer
)
from .models import Customer
from .serializers import CustomerSerializer


class CustomerListCreateView(generics.ListCreateAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    permission_classes = [AllowAny]


class CustomerDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer
    permission_classes = [AllowAny]


@api_view(["PATCH"])
def start_visit(request, pk):

    customer = Customer.objects.get(id=pk)

    customer.visit_started = True
    customer.save()

    return Response({
        "message": "Visit Started"
    })


@api_view(["PATCH"])
def complete_visit(request, pk):

    customer = Customer.objects.get(id=pk)

    customer.visit_completed = True
    customer.status = "Completed"

    customer.save()

    return Response({
        "message": "Visit Completed"
    })

from rest_framework import generics


class CustomerAssignmentListCreateView(
    generics.ListCreateAPIView
):
    queryset = CustomerAssignment.objects.all()
    serializer_class = CustomerAssignmentSerializer
    permission_classes = [AllowAny]