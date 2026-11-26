from django.db import connection
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    """Liveness + database check used by Docker and uptime monitors."""
    with connection.cursor() as cur:
        cur.execute("SELECT 1")
    return Response({"status": "ok", "service": "lokynex-shop-api"})
