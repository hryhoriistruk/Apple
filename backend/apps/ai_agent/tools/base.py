import inspect
from dataclasses import dataclass
from typing import Any, Callable


@dataclass
class Tool:
    name: str
    description: str
    parameters: dict
    handler: Callable[..., Any]

    def schema(self) -> dict:
        return {"name": self.name, "description": self.description, "parameters": self.parameters}

    def run(self, **kwargs):
        return self.handler(**kwargs)


class ToolRegistry:
    def __init__(self):
        self._tools: dict[str, Tool] = {}

    def register(self, tool: Tool):
        self._tools[tool.name] = tool

    def get(self, name: str) -> Tool | None:
        return self._tools.get(name)

    def schemas(self) -> list[dict]:
        return [t.schema() for t in self._tools.values()]

    def execute(self, name: str, arguments: dict) -> dict:
        tool = self.get(name)
        if not tool:
            return {"error": f"Unknown tool: {name}"}
        try:
            result = tool.run(**arguments)
            return {"ok": True, "data": result}
        except TypeError as exc:
            return {"error": f"Invalid arguments: {exc}"}
        except Exception as exc:
            return {"error": str(exc)}


registry = ToolRegistry()


def tool(name: str, description: str, parameters: dict):
    def decorator(fn):
        registry.register(Tool(name=name, description=description,
                               parameters=parameters, handler=fn))
        return fn
    return decorator