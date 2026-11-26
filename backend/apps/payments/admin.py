from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ["order", "method", "status", "amount", "is_test_mode", "created_at"]
    list_filter = ["method", "status", "is_test_mode"]
    search_fields = ["order__order_number", "transaction_id"]
    readonly_fields = ["created_at", "updated_at"]
