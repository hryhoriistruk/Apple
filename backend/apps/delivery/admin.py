from django.contrib import admin
from .models import Delivery


@admin.register(Delivery)
class DeliveryAdmin(admin.ModelAdmin):
    list_display = ["order", "method", "status", "tracking_number", "estimated_delivery", "actual_delivery"]
    list_filter = ["method", "status"]
    search_fields = ["order__order_number", "tracking_number", "warehouse_number"]
    readonly_fields = ["created_at", "updated_at"]
