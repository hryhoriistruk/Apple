from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from drf_spectacular.utils import extend_schema
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer


@extend_schema(tags=["Cart"])
class CartViewSet(viewsets.ModelViewSet):
    serializer_class = CartSerializer

    def get_queryset(self):
        if self.request.user.is_authenticated:
            cart, _ = Cart.objects.get_or_create(user=self.request.user)
            return Cart.objects.filter(id=cart.id)
        else:
            session_key = self.request.session.session_key
            if not session_key:
                self.request.session.create()
                session_key = self.request.session.session_key
            cart, _ = Cart.objects.get_or_create(session_key=session_key)
            return Cart.objects.filter(id=cart.id)

    @action(detail=False, methods=["post"])
    def add_item(self, request):
        cart = self.get_queryset().first()
        serializer = CartItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(cart=cart)
        return Response(CartSerializer(cart).data)

    @action(detail=False, methods=["post"])
    def update_item(self, request):
        cart = self.get_queryset().first()
        item = cart.items.filter(variant_id=request.data.get("variant_id")).first()
        if item:
            item.quantity = request.data.get("quantity", item.quantity)
            item.save()
        return Response(CartSerializer(cart).data)

    @action(detail=False, methods=["post"])
    def remove_item(self, request):
        cart = self.get_queryset().first()
        item = cart.items.filter(variant_id=request.data.get("variant_id")).first()
        if item:
            item.delete()
        return Response(CartSerializer(cart).data)

    @action(detail=False, methods=["post"])
    def clear(self, request):
        cart = self.get_queryset().first()
        cart.items.all().delete()
        return Response(CartSerializer(cart).data)
