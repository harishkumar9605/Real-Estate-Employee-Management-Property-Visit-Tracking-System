from django.urls import path
from .views import *

urlpatterns = [
    path(
        "",
        CustomerListCreateView.as_view()
    ),

    path(
        "<int:pk>/",
        CustomerDetailView.as_view()
    ),

    path(
        "<int:pk>/start-visit/",
        start_visit
    ),

    path(
        "<int:pk>/complete-visit/",
        complete_visit
    ),

    path(
    "assignments/",
    CustomerAssignmentListCreateView.as_view()
),
]