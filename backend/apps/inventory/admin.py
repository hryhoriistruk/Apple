from django.contrib import admin
from .models import Inventory


@admin.register(Inventory)
class InventoryAdmin(admin.ModelAdmin):
    list_display = ["variant", "quantity", "reserved_quantity", "available_quantity", "is_low_stock", "is_in_stock"]
    search_fields = ["variant__product__name", "variant__sku"]
    readonly_fields = ["available_quantity", "is_low_stock", "is_in_stock"]
