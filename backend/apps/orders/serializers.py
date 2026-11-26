from rest_framework import serializers
from .models import Order, OrderItem
from apps.catalog.serializers import ProductVariantSerializer
from apps.accounts.serializers import AddressSerializer


class OrderItemSerializer(serializers.ModelSerializer):
    variant = ProductVariantSerializer(read_only=True)
    total = serializers.ReadOnlyField()

    class Meta:
        model = OrderItem
        fields = ["id", "variant", "quantity", "price", "total"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    shipping_address = AddressSerializer(read_only=True)

    class Meta:
        model = Order
        fields = [
            "id", "order_number", "user", "status", "shipping_address",
            "total_price", "subtotal", "discount", "shipping_cost",
            "notes", "items", "created_at", "updated_at"
        ]
        read_only_fields = ["order_number", "created_at", "updated_at"]


class CreateOrderSerializer(serializers.Serializer):
    shipping_address_id = serializers.IntegerField()
    notes = serializers.CharField(required=False, allow_blank=True)
