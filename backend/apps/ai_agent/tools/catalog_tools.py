"""Інструменти доступу до реального каталогу.

АДАПТУЙ під свої моделі каталогу. Нижче — припущення:
- apps.catalog.models.Product (name, slug, description, category, brand, is_active)
- apps.catalog.models.ProductVariant (product, sku, price, stock, attributes)
- apps.catalog.models.Category (name, slug, parent)
- apps.catalog.models.Review (product, rating, text, user)
"""
from decimal import Decimal

from django.db.models import Q

from .base import tool


def _serialize_product(product, variant=None) -> dict:
    data = {
        "id": product.id,
        "name": product.name,
        "slug": getattr(product, "slug", ""),
        "description": getattr(product, "description", "") or "",
        "brand": getattr(getattr(product, "brand", None), "name", None),
        "category": getattr(getattr(product, "category", None), "name", None),
        "url": f"/product/{getattr(product, 'slug', product.id)}/",
    }
    if variant is not None:
        data["variant"] = {
            "id": variant.id,
            "sku": getattr(variant, "sku", ""),
            "price": str(variant.price),
            "stock": getattr(variant, "stock", 0),
            "attributes": getattr(variant, "attributes", {}),
        }
    else:
        variants = list(product.variants.all()[:20]) if hasattr(product, "variants") else []
        data["variants"] = [{
            "id": v.id,
            "sku": getattr(v, "sku", ""),
            "price": str(v.price),
            "stock": getattr(v, "stock", 0),
            "attributes": getattr(v, "attributes", {}),
        } for v in variants]
    return data


# ---------------------------------------------------------------------------
@tool(
    name="search_products",
    description="Пошук товарів у каталозі LOKYNEX Shop. Повертає реальні товари з цінами та наявністю.",
    parameters={
        "type": "object",
        "properties": {
            "query": {"type": "string", "description": "Пошуковий запит (назва, категорія, бренд)"},
            "category": {"type": "string", "description": "Категорія (напр., 'MacBook', 'iPhone')"},
            "min_price": {"type": "number", "description": "Мінімальна ціна в UAH"},
            "max_price": {"type": "number", "description": "Максимальна ціна в UAH"},
            "in_stock_only": {"type": "boolean", "default": True},
            "limit": {"type": "integer", "default": 10},
        },
        "required": ["query"],
    },
)
def search_products(query: str, category: str | None = None,
                    min_price: float | None = None, max_price: float | None = None,
                    in_stock_only: bool = True, limit: int = 10) -> dict:
    from apps.catalog.models import Product, ProductVariant

    qs = Product.objects.filter(is_active=True).select_related("category", "brand")
    if query:
        qs = qs.filter(
            Q(name__icontains=query) |
            Q(description__icontains=query) |
            Q(brand__name__icontains=query)
        )
    if category:
        qs = qs.filter(Q(category__name__iexact=category) | Q(category__slug__iexact=category))

    if min_price is not None or max_price is not None:
        variant_q = Q()
        if min_price is not None:
            variant_q &= Q(variants__price__gte=Decimal(str(min_price)))
        if max_price is not None:
            variant_q &= Q(variants__price__lte=Decimal(str(max_price)))
        qs = qs.filter(variant_q).distinct()

    if in_stock_only:
        qs = qs.filter(variants__stock__gt=0).distinct()

    products = list(qs[:limit])
    return {
        "count": len(products),
        "products": [_serialize_product(p) for p in products],
    }


@tool(
    name="get_product_details",
    description="Детальна інформація про товар за ID або slug.",
    parameters={
        "type": "object",
        "properties": {
            "product_id": {"type": "integer"},
            "slug": {"type": "string"},
        },
    },
)
def get_product_details(product_id: int | None = None, slug: str | None = None) -> dict:
    from apps.catalog.models import Product
    qs = Product.objects.filter(is_active=True).select_related("category", "brand")
    if product_id:
        product = qs.filter(id=product_id).first()
    elif slug:
        product = qs.filter(slug=slug).first()
    else:
        return {"error": "product_id or slug required"}
    if not product:
        return {"error": "Product not found"}
    data = _serialize_product(product)
    data["specifications"] = getattr(product, "specifications", {}) or {}
    return data


@tool(
    name="get_product_variants",
    description="Усі варіанти товару (колір, пам'ять, конфігурація) з цінами та наявністю.",
    parameters={
        "type": "object",
        "properties": {"product_id": {"type": "integer"}},
        "required": ["product_id"],
    },
)
def get_product_variants(product_id: int) -> dict:
    from apps.catalog.models import ProductVariant
    variants = ProductVariant.objects.filter(product_id=product_id).order_by("price")
    return {
        "variants": [{
            "id": v.id, "sku": getattr(v, "sku", ""),
            "price": str(v.price), "stock": getattr(v, "stock", 0),
            "attributes": getattr(v, "attributes", {}),
        } for v in variants],
    }


@tool(
    name="get_product_specifications",
    description="Технічні характеристики товару.",
    parameters={
        "type": "object",
        "properties": {"product_id": {"type": "integer"}},
        "required": ["product_id"],
    },
)
def get_product_specifications(product_id: int) -> dict:
    from apps.catalog.models import Product
    product = Product.objects.filter(id=product_id, is_active=True).first()
    if not product:
        return {"error": "Product not found"}
    return {"specifications": getattr(product, "specifications", {}) or {}}


@tool(
    name="check_product_availability",
    description="Перевірка наявності товару (загалом або конкретного варіанту).",
    parameters={
        "type": "object",
        "properties": {
            "product_id": {"type": "integer"},
            "variant_id": {"type": "integer"},
        },
        "required": ["product_id"],
    },
)
def check_product_availability(product_id: int, variant_id: int | None = None) -> dict:
    from apps.catalog.models import ProductVariant
    qs = ProductVariant.objects.filter(product_id=product_id)
    if variant_id:
        qs = qs.filter(id=variant_id)
    variants = list(qs)
    in_stock = [v for v in variants if getattr(v, "stock", 0) > 0]
    return {
        "available": bool(in_stock),
        "in_stock_variants": [{"id": v.id, "stock": getattr(v, "stock", 0),
                                "price": str(v.price)} for v in in_stock],
    }


@tool(
    name="get_current_price",
    description="Актуальна ціна товару або варіанту.",
    parameters={
        "type": "object",
        "properties": {
            "product_id": {"type": "integer"},
            "variant_id": {"type": "integer"},
        },
        "required": ["product_id"],
    },
)
def get_current_price(product_id: int, variant_id: int | None = None) -> dict:
    from apps.catalog.models import ProductVariant
    qs = ProductVariant.objects.filter(product_id=product_id)
    if variant_id:
        v = qs.filter(id=variant_id).first()
        return {"variant_id": variant_id, "price": str(v.price)} if v else {"error": "Variant not found"}
    prices = list(qs.values_list("price", flat=True))
    if not prices:
        return {"error": "No variants"}
    return {"min_price": str(min(prices)), "max_price": str(max(prices))}


@tool(
    name="compare_products",
    description="Порівняти до 4 товарів за характеристиками та ціною.",
    parameters={
        "type": "object",
        "properties": {
            "product_ids": {"type": "array", "items": {"type": "integer"}, "maxItems": 4},
        },
        "required": ["product_ids"],
    },
)
def compare_products(product_ids: list[int]) -> dict:
    from apps.catalog.models import Product
    if len(product_ids) > 4:
        return {"error": "Максимум 4 товари"}
    products = Product.objects.filter(id__in=product_ids, is_active=True)
    result = []
    for p in products:
        variants = list(p.variants.all())
        prices = [v.price for v in variants]
        result.append({
            "id": p.id,
            "name": p.name,
            "specifications": getattr(p, "specifications", {}) or {},
            "price_range": {
                "min": str(min(prices)) if prices else None,
                "max": str(max(prices)) if prices else None,
            },
            "in_stock": any(getattr(v, "stock", 0) > 0 for v in variants),
        })
    return {"products": result}


@tool(
    name="get_product_reviews",
    description="Відгуки клієнтів на товар.",
    parameters={
        "type": "object",
        "properties": {"product_id": {"type": "integer"}, "limit": {"type": "integer", "default": 5}},
        "required": ["product_id"],
    },
)
def get_product_reviews(product_id: int, limit: int = 5) -> dict:
    from apps.catalog.models import Review
    qs = Review.objects.filter(product_id=product_id).order_by("-created_at")[:limit]
    return {"reviews": [{"rating": r.rating, "text": r.text} for r in qs]}