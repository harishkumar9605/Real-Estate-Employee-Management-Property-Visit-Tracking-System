from django.urls import path
from .views import (
    VisitListCreateView,
    VisitDetailView,
    check_in,
    check_out
)

urlpatterns = [
    path('', VisitListCreateView.as_view(), name='visit-list'),
    path('<int:pk>/', VisitDetailView.as_view(), name='visit-detail'),

    path('<int:pk>/check-in/', check_in, name='check-in'),
    path('<int:pk>/check-out/', check_out, name='check-out'),
]