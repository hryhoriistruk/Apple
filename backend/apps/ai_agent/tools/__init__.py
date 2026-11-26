from .base import registry, Tool, ToolRegistry  # noqa: F401

_LOADED = False


def ensure_loaded():
    global _LOADED
    if _LOADED:
        return
    from . import catalog_tools  # noqa: F401
    from . import accessory_tools  # noqa: F401
    from . import cart_tools  # noqa: F401
    _LOADED = True


__all__ = ["registry", "ensure_loaded", "Tool", "ToolRegistry"]