# apps/ai_agent/tools/cart_tools.py
from __future__ import annotations

from .base import tool


@tool(
    name="add_to_cart",
    description="Додати товар у кошик. ВИКЛИКАЙ ЛИШЕ ПІСЛЯ ЯВНОГО ПІДТВЕРДЖЕННЯ КЛІЄНТА.",
    parameters={
        "type": "object",
        "properties": {
            "product_id": {"type": "integer"},
            "variant_id": {"type": "integer"},
            "quantity": {"type": "integer", "default": 1},
        },
        "required": ["product_id", "variant_id"],
    },
)
def add_to_cart(product_id: int, variant_id: int, quantity: int = 1) -> dict:
    return {
        "pending_confirmation": True,
        "message": "Готово додати. Підтвердіть, будь ласка, додавання в кошик.",
        "product_id": product_id,
        "variant_id": variant_id,
        "quantity": quantity,
    }


@tool(
    name="save_favorite",
    description="Зберегти товар в обране.",
    parameters={
        "type": "object",
        "properties": {"product_id": {"type": "integer"}},
        "required": ["product_id"],
    },
)
def save_favorite(product_id: int) -> dict:
    return {
        "pending_confirmation": True,
        "product_id": product_id,
        "message": "Зберегти цей товар в обране?",
    }