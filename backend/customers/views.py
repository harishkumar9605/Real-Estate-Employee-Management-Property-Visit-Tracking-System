from rest_framework.generics import RetrieveUpdateDestroyAPIView
from .models import Customer
from .serializers import CustomerSerializer

class CustomerDetailView(RetrieveUpdateDestroyAPIView):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer