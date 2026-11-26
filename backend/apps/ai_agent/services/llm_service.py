import json
import logging
import time
from abc import ABC, abstractmethod
from dataclasses import dataclass, field
from typing import Any, Callable, Generator, Optional

from django.conf import settings

logger = logging.getLogger(__name__)


@dataclass
class ToolCall:
    id: str
    name: str
    arguments: dict


@dataclass
class LLMResponse:
    content: str
    tool_calls: list[ToolCall] = field(default_factory=list)
    finish_reason: str = "stop"
    usage: dict = field(default_factory=dict)
    raw: Any = None


class LLMProvider(ABC):
    """Абстракція LLM-провайдера."""

    @abstractmethod
    def chat(
        self,
        messages: list[dict],
        tools: Optional[list[dict]] = None,
        temperature: float = 0.7,
        max_tokens: int = 2000,
    ) -> LLMResponse:
        ...

    @abstractmethod
    def stream(
        self,
        messages: list[dict],
        tools: Optional[list[dict]] = None,
        temperature: float = 0.7,
        max_tokens: int = 2000,
    ) -> Generator[dict, None, None]:
        ...


# ---------------------------------------------------------------------------
# OpenAI (also works with Groq, OpenRouter, Together, etc. via base_url)
# ---------------------------------------------------------------------------
class OpenAIProvider(LLMProvider):
    def __init__(self):
        from openai import OpenAI
        # base_url=None -> стандартний OpenAI.
        # Для Groq: OPENAI_BASE_URL=https://api.groq.com/openai/v1
        base_url = getattr(settings, "OPENAI_BASE_URL", None) or None
        self.client = OpenAI(
            api_key=settings.OPENAI_API_KEY,
            base_url=base_url,
        )
        self.model = getattr(settings, "OPENAI_MODEL", "gpt-4o")
        self._provider_label = "groq" if base_url and "groq.com" in base_url else "openai"

    def _build_tools(self, tools):
        if not tools:
            return None
        return [{"type": "function", "function": t} for t in tools]

    def chat(self, messages, tools=None, temperature=0.7, max_tokens=2000):
        kwargs = dict(model=self.model, messages=messages,
                      temperature=temperature, max_tokens=max_tokens)
        if tools:
            kwargs["tools"] = self._build_tools(tools)
        try:
            resp = self.client.chat.completions.create(**kwargs)
        except Exception as exc:
            logger.exception("%s chat failed (model=%s)", self._provider_label, self.model)
            raise

        msg = resp.choices[0].message
        tool_calls = []
        if getattr(msg, "tool_calls", None):
            for tc in msg.tool_calls:
                try:
                    args = json.loads(tc.function.arguments or "{}")
                except json.JSONDecodeError:
                    args = {"_raw": tc.function.arguments}
                tool_calls.append(ToolCall(
                    id=tc.id,
                    name=tc.function.name,
                    arguments=args,
                ))
        usage = getattr(resp, "usage", None)
        return LLMResponse(
            content=msg.content or "",
            tool_calls=tool_calls,
            finish_reason=resp.choices[0].finish_reason or "stop",
            usage={
                "prompt_tokens": getattr(usage, "prompt_tokens", 0) if usage else 0,
                "completion_tokens": getattr(usage, "completion_tokens", 0) if usage else 0,
                "total_tokens": getattr(usage, "total_tokens", 0) if usage else 0,
            },
            raw=resp,
        )

    def stream(self, messages, tools=None, temperature=0.7, max_tokens=2000):
        kwargs = dict(model=self.model, messages=messages, temperature=temperature,
                      max_tokens=max_tokens, stream=True)
        if tools:
            kwargs["tools"] = self._build_tools(tools)
        stream = self.client.chat.completions.create(**kwargs)
        for chunk in stream:
            if not chunk.choices:
                continue
            delta = chunk.choices[0].delta
            if getattr(delta, "content", None):
                yield {"type": "text", "content": delta.content}
            if getattr(delta, "tool_calls", None):
                for tc in delta.tool_calls:
                    yield {"type": "tool_delta", "data": tc.model_dump()}


# ---------------------------------------------------------------------------
# Anthropic
# ---------------------------------------------------------------------------
class AnthropicProvider(LLMProvider):
    def __init__(self):
        import anthropic
        self.client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)
        self.model = getattr(settings, "ANTHROPIC_MODEL", "claude-3-5-sonnet-latest")

    def _convert_messages(self, messages):
        system = ""
        converted = []
        for m in messages:
            if m["role"] == "system":
                system += m["content"] + "\n"
                continue
            if m["role"] == "tool":
                converted.append({
                    "role": "user",
                    "content": [{"type": "tool_result", "tool_use_id": m.get("tool_call_id", ""),
                                 "content": m["content"]}],
                })
                continue
            converted.append({"role": m["role"], "content": m["content"]})
        return system.strip(), converted

    def _build_tools(self, tools):
        if not tools:
            return None
        return [{"name": t["name"], "description": t.get("description", ""),
                 "input_schema": t.get("parameters", {})} for t in tools]

    def chat(self, messages, tools=None, temperature=0.7, max_tokens=2000):
        system, converted = self._convert_messages(messages)
        kwargs = dict(model=self.model, system=system, messages=converted,
                      temperature=temperature, max_tokens=max_tokens)
        if tools:
            kwargs["tools"] = self._build_tools(tools)
        resp = self.client.messages.create(**kwargs)

        content = ""
        tool_calls = []
        for block in resp.content:
            if block.type == "text":
                content += block.text
            elif block.type == "tool_use":
                tool_calls.append(ToolCall(id=block.id, name=block.name, arguments=block.input))
        return LLMResponse(
            content=content,
            tool_calls=tool_calls,
            finish_reason=resp.stop_reason or "stop",
            usage={"prompt_tokens": resp.usage.input_tokens,
                   "completion_tokens": resp.usage.output_tokens,
                   "total_tokens": resp.usage.input_tokens + resp.usage.output_tokens},
            raw=resp,
        )

    def stream(self, messages, tools=None, temperature=0.7, max_tokens=2000):
        system, converted = self._convert_messages(messages)
        kwargs = dict(model=self.model, system=system, messages=converted,
                      temperature=temperature, max_tokens=max_tokens, stream=True)
        if tools:
            kwargs["tools"] = self._build_tools(tools)
        with self.client.messages.stream(**kwargs) as stream:
            for event in stream:
                if event.type == "content_block_delta" and event.delta.type == "text_delta":
                    yield {"type": "text", "content": event.delta.text}


# ---------------------------------------------------------------------------
# Google Gemini
# ---------------------------------------------------------------------------
class GeminiProvider(LLMProvider):
    def __init__(self):
        import google.generativeai as genai
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.model_name = getattr(settings, "GEMINI_MODEL", "gemini-1.5-pro")
        self.genai = genai

    def _build_tools(self, tools):
        if not tools:
            return None
        decls = [{"name": t["name"], "description": t.get("description", ""),
                  "parameters": t.get("parameters", {"type": "object", "properties": {}})}
                 for t in tools]
        return [{"function_declarations": decls}]

    def chat(self, messages, tools=None, temperature=0.7, max_tokens=2000):
        model = self.genai.GenerativeModel(
            self.model_name,
            system_instruction=next((m["content"] for m in messages if m["role"] == "system"), None),
            tools=self._build_tools(tools),
        )
        history = []
        for m in messages:
            if m["role"] == "system":
                continue
            if m["role"] == "tool":
                history.append({"role": "user", "parts": [
                    {"function_response": {"name": m.get("name", ""),
                                           "response": {"result": m["content"]}}}
                ]})
                continue
            history.append({"role": "model" if m["role"] == "assistant" else "user",
                            "parts": [m["content"]]})

        last = history.pop()
        chat = model.start_chat(history=history)
        resp = chat.send_message(last["parts"][0],
                                 generation_config={"temperature": temperature,
                                                    "max_output_tokens": max_tokens})

        content = ""
        tool_calls = []
        for part in resp.candidates[0].content.parts:
            if hasattr(part, "text") and part.text:
                content += part.text
            if hasattr(part, "function_call") and part.function_call:
                fc = part.function_call
                tool_calls.append(ToolCall(id=f"gemini-{time.time()}",
                                           name=fc.name, arguments=dict(fc.args)))
        return LLMResponse(
            content=content, tool_calls=tool_calls, finish_reason="stop",
            usage=getattr(resp, "usage_metadata", {}) or {},
            raw=resp,
        )

    def stream(self, messages, tools=None, temperature=0.7, max_tokens=2000):
        model = self.genai.GenerativeModel(
            self.model_name,
            system_instruction=next((m["content"] for m in messages if m["role"] == "system"), None),
            tools=self._build_tools(tools),
        )
        history = [{"role": "model" if m["role"] == "assistant" else "user",
                    "parts": [m["content"]]} for m in messages if m["role"] != "system"]
        last = history.pop()
        chat = model.start_chat(history=history)
        for chunk in chat.send_message(last["parts"][0], stream=True,
                                       generation_config={"temperature": temperature,
                                                          "max_output_tokens": max_tokens}):
            if chunk.text:
                yield {"type": "text", "content": chunk.text}


# ---------------------------------------------------------------------------
# Groq (OpenAI-сумісний; окремий клас для явності)
# ---------------------------------------------------------------------------
class GroqProvider(OpenAIProvider):
    """Groq використовує OpenAI SDK з іншим base_url."""

    def __init__(self):
        from openai import OpenAI
        self.client = OpenAI(
            api_key=settings.GROQ_API_KEY,
            base_url="https://api.groq.com/openai/v1",
        )
        self.model = getattr(settings, "GROQ_MODEL", "openai/gpt-oss-120b")
        self._provider_label = "groq"


# ---------------------------------------------------------------------------
# Фабрика
# ---------------------------------------------------------------------------
PROVIDERS = {
    "openai": OpenAIProvider,
    "anthropic": AnthropicProvider,
    "gemini": GeminiProvider,
    "groq": GroqProvider,
}


def get_provider(name: Optional[str] = None) -> LLMProvider:
    name = name or getattr(settings, "LLM_PROVIDER", "openai")
    if name not in PROVIDERS:
        raise ValueError(f"Unknown LLM provider: {name}")
    return PROVIDERS[name]()


def chat_with_retry(provider: LLMProvider, *args, retries: int = 3, **kwargs) -> LLMResponse:
    """Обгортка з retry-логікою."""
    last_exc = None
    for attempt in range(retries):
        try:
            return provider.chat(*args, **kwargs)
        except Exception as exc:
            last_exc = exc
            wait = 2 ** attempt
            logger.warning("LLM attempt %s failed (%s), retrying in %ss", attempt + 1, exc, wait)
            time.sleep(wait)
    raise last_exc