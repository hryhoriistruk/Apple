from django.contrib import admin
from .models import TradeInRequest


@admin.register(TradeInRequest)
class TradeInRequestAdmin(admin.ModelAdmin):
    list_display = ["user", "device_type", "device_model", "estimated_value", "status", "created_at"]
    list_filter = ["status", "device_type"]
    search_fields = ["user__email", "device_model"]
    date_hierarchy = "created_at"
