from django.contrib import admin
from .models import Category, Brand, Product, ProductVariant, ProductImage, Specification


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "parent", "order", "is_active"]
    list_filter = ["is_active", "parent"]
    search_fields = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "is_active"]
    list_filter = ["is_active"]
    search_fields = ["name", "slug"]
    prepopulated_fields = {"slug": ("name",)}


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


class SpecificationInline(admin.TabularInline):
    model = Specification
    extra = 1


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ["name", "slug", "category", "brand", "is_active", "is_featured", "is_new", "created_at"]
    list_filter = ["is_active", "is_featured", "is_new", "category", "brand"]
    search_fields = ["name", "slug", "sku"]
    prepopulated_fields = {"slug": ("name",)}
    inlines = [ProductVariantInline, ProductImageInline, SpecificationInline]
    date_hierarchy = "created_at"


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
    list_display = ["product", "color", "storage", "price", "compare_at_price", "is_active"]
    list_filter = ["color", "is_active"]
    search_fields = ["product__name", "sku"]


@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ["product", "variant", "order", "is_primary"]
    list_filter = ["is_primary"]


@admin.register(Specification)
class SpecificationAdmin(admin.ModelAdmin):
    list_display = ["product", "key", "value", "order"]
    search_fields = ["product__name", "key", "value"]
