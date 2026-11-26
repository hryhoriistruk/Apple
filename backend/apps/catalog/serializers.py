from rest_framework import serializers
from .models import Category, Brand, Product, ProductVariant, ProductImage, Specification


class CategorySerializer(serializers.ModelSerializer):
    children = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ["id", "name", "slug", "description", "image", "parent", "order", "is_active", "children"]

    def get_children(self, obj):
        children = obj.children.filter(is_active=True)
        return CategorySerializer(children, many=True).data


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ["id", "name", "slug", "description", "logo", "website", "is_active"]


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ["id", "image", "alt_text", "order", "is_primary"]


class SpecificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Specification
        fields = ["id", "key", "value", "order"]


class ProductVariantSerializer(serializers.ModelSerializer):
    color_display = serializers.CharField(source="get_color_display", read_only=True)
    is_in_stock = serializers.SerializerMethodField()

    class Meta:
        model = ProductVariant
        fields = [
            "id", "color", "color_display", "storage", "sku", "price", "compare_at_price",
            "is_active", "is_in_stock"
        ]

    def get_is_in_stock(self, obj):
        return hasattr(obj, 'inventory') and obj.inventory.is_in_stock if hasattr(obj, 'inventory') else True


class ProductListSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    brand_name = serializers.CharField(source="brand.name", read_only=True)
    primary_image = serializers.SerializerMethodField()
    lowest_price = serializers.SerializerMethodField()
    is_on_sale = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id", "name", "slug", "category_name", "brand_name", "sku",
            "is_active", "is_featured", "is_new", "primary_image",
            "lowest_price", "is_on_sale", "created_at"
        ]

    def get_primary_image(self, obj):
        primary = obj.images.filter(is_primary=True).first()
        if primary:
            return ProductImageSerializer(primary).data
        first = obj.images.first()
        return ProductImageSerializer(first).data if first else None

    def get_lowest_price(self, obj):
        variants = obj.variants.filter(is_active=True)
        if variants:
            return min(v.price for v in variants)
        return None

    def get_is_on_sale(self, obj):
        return obj.variants.filter(is_active=True, compare_at_price__isnull=False).exists()


class ProductDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    specifications = SpecificationSerializer(many=True, read_only=True)
    lowest_price = serializers.SerializerMethodField()
    highest_price = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id", "name", "slug", "description", "category", "brand", "sku",
            "is_active", "is_featured", "is_new", "images", "variants",
            "specifications", "lowest_price", "highest_price", "created_at", "updated_at"
        ]

    def get_lowest_price(self, obj):
        variants = obj.variants.filter(is_active=True)
        if variants:
            return min(v.price for v in variants)
        return None

    def get_highest_price(self, obj):
        variants = obj.variants.filter(is_active=True)
        if variants:
            return max(v.price for v in variants)
        return None
