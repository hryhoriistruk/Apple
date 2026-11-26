import json
import logging
from typing import Generator

from django.conf import settings

from apps.ai_agent.models import AIConversation, AIMessage
from apps.ai_agent.prompts.system_prompt import SYSTEM_PROMPT
from apps.ai_agent.tools import registry, ensure_loaded
ensure_loaded()  # переконуємось, що всі інструменти зареєстровані
from .llm_service import get_provider, chat_with_retry

logger = logging.getLogger(__name__)


class ConversationService:
    def __init__(self, conversation: AIConversation):
        self.conversation = conversation
        self.provider = get_provider()

    def _history(self) -> list[dict]:
        limit = getattr(settings, "AI_MAX_HISTORY_MESSAGES", 30)
        messages = list(
            self.conversation.messages.order_by("-created_at")[:limit]
        )[::-1]
        result = []
        for m in messages:
            entry = {"role": m.role, "content": m.content}
            if m.metadata.get("tool_call_id"):
                entry["tool_call_id"] = m.metadata["tool_call_id"]
                entry["name"] = m.metadata.get("name", "")
            result.append(entry)
        return result

    def _build_messages(self, user_input: str) -> list[dict]:
        messages = [{"role": "system", "content": SYSTEM_PROMPT}]
        messages += self._history()
        messages.append({"role": "user", "content": user_input})
        return messages

    # ------------------------------------------------------------------
    def send(self, user_input: str, stream: bool = False):
        """Надсилає повідомлення, обробляє tool calls (до N ітерацій)."""
        AIMessage.objects.create(conversation=self.conversation, role="user", content=user_input)
        self.conversation.save(update_fields=["updated_at"])

        messages = self._build_messages(user_input)
        tools = registry.schemas()

        for iteration in range(getattr(settings, "AI_MAX_TOOL_ITERATIONS", 8)):
            if stream:
                yield from self._stream_iteration(messages, tools)
                return  # streaming-режим спрощений: одна ітерація з текстом
            resp = chat_with_retry(self.provider, messages, tools=tools)
            AIMessage.objects.create(
                conversation=self.conversation, role="assistant",
                content=resp.content or "",
                metadata={"usage": resp.usage, "finish_reason": resp.finish_reason,
                          "tool_calls": [tc.name for tc in resp.tool_calls]},
            )
            if not resp.tool_calls:
                self.conversation.save(update_fields=["updated_at"])
                yield {"type": "message", "content": resp.content}
                return

            # Додаємо assistant tool_calls у контекст
            messages.append({
                "role": "assistant",
                "content": resp.content or "",
                "tool_calls": [{"id": tc.id, "type": "function",
                                "function": {"name": tc.name,
                                             "arguments": json.dumps(tc.arguments)}}
                               for tc in resp.tool_calls],
            })

            for tc in resp.tool_calls:
                result = registry.execute(tc.name, tc.arguments)
                result_str = json.dumps(result, ensure_ascii=False, default=str)
                AIMessage.objects.create(
                    conversation=self.conversation, role="system",
                    content=f"[tool:{tc.name}] {result_str}",
                    metadata={"tool_call_id": tc.id, "name": tc.name,
                              "tool_name": tc.name, "tool_result": result},
                )
                messages.append({"role": "tool", "tool_call_id": tc.id,
                                 "name": tc.name, "content": result_str})
                yield {"type": "tool_call", "name": tc.name,
                       "arguments": tc.arguments, "result": result}

        # Fallback, якщо перевищено ліміт ітерацій
        yield {"type": "message",
               "content": "Вибачте, не вдалося завершити обробку запиту. Спробуйте переформулювати."}

    def _stream_iteration(self, messages, tools):
        for event in self.provider.stream(messages, tools=tools):
            if event["type"] == "text":
                yield {"type": "delta", "content": event["content"]}
        yield {"type": "done"}


def get_or_create_conversation(user=None, session_key: str | None = None) -> AIConversation:
    if user and user.is_authenticated:
        conv = AIConversation.objects.filter(user=user).order_by("-updated_at").first()
        if conv:
            return conv
        return AIConversation.objects.create(user=user)
    if session_key:
        conv = AIConversation.objects.filter(session_key=session_key).first()
        if conv:
            return conv
    return AIConversation.objects.create(session_key=session_key or None)