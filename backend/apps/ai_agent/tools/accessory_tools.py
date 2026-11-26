from .base import tool


@tool(
    name="search_accessories",
    description="Пошук аксесуарів, сумісних з конкретним пристроєм.",
    parameters={
        "type": "object",
        "properties": {
            "device_name": {"type": "string", "description": "Напр., 'MacBook Pro 14 M3'"},
            "device_product_id": {"type": "integer"},
            "accessory_type": {"type": "string", "description": "charger, case, adapter, band, etc."},
            "limit": {"type": "integer", "default": 10},
        },
        "required": ["device_name"],
    },
)
def search_accessories(device_name: str, device_product_id: int | None = None,
                       accessory_type: str | None = None, limit: int = 10) -> dict:
    from apps.catalog.models import Product
    from django.db.models import Q
    qs = Product.objects.filter(is_active=True, variants__stock__gt=0).distinct()
    qs = qs.filter(Q(category__name__icontains="accessor") |
                   Q(category__slug__icontains="accessor") |
                   Q(name__icontains="accessor"))
    if accessory_type:
        qs = qs.filter(Q(name__icontains=accessory_type) |
                       Q(category__name__icontains=accessory_type))
    # Фільтр за сумісністю (спрощено — пошук згадки пристрою в описі/специфікаціях)
    candidates = []
    for p in qs[:100]:
        compat = (getattr(p, "compatibility", "") or "") + " " + (p.description or "")
        if device_name.lower().split()[0] in compat.lower():
            candidates.append({
                "id": p.id, "name": p.name, "url": f"/product/{p.slug}/",
                "price": str(p.variants.first().price) if p.variants.exists() else None,
            })
        if len(candidates) >= limit:
            break
    return {"accessories": candidates}


@tool(
    name="check_compatibility",
    description="Перевірити, чи аксесуар/товар сумісний з пристроєм.",
    parameters={
        "type": "object",
        "properties": {
            "product_id": {"type": "integer"},
            "device_name": {"type": "string"},
        },
        "required": ["product_id", "device_name"],
    },
)
def check_compatibility(product_id: int, device_name: str) -> dict:
    from apps.catalog.models import Product
    p = Product.objects.filter(id=product_id).first()
    if not p:
        return {"error": "Product not found"}
    compat = (getattr(p, "compatibility", "") or "") + " " + (p.description or "")
    compatible = device_name.lower() in compat.lower()
    return {"compatible": compatible,
            "reason": "Згадується в сумісності" if compatible else "Не знайдено підтвердження сумісності"}