import json
import logging

from django.conf import settings
from django.http import StreamingHttpResponse
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.ai_agent.models import AIConversation
from .serializers import ChatRequestSerializer, AIConversationSerializer, AIMessageSerializer
from apps.ai_agent.services.conversation_service import (
    ConversationService, get_or_create_conversation,
)

logger = logging.getLogger(__name__)


def _get_session_key(request) -> str | None:
    if not request.session.session_key:
        request.session.create()
    return request.session.session_key


def _rate_limit_ok(request) -> bool:
    limit = getattr(settings, "AI_RATE_LIMIT_PER_MINUTE", 20)
    key = f"ai_rl_{request.session.session_key or request.META.get('REMOTE_ADDR')}"
    from django.core.cache import cache
    count = cache.get(key, 0)
    if count >= limit:
        return False
    cache.set(key, count + 1, timeout=60)
    return True


class ChatView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        if not getattr(settings, "AI_FEATURES_ENABLED", True):
            return Response({"error": "AI features disabled"},
                            status=status.HTTP_503_SERVICE_UNAVAILABLE)
        if not _rate_limit_ok(request):
            return Response({"error": "Занадто багато запитів"},
                            status=status.HTTP_429_TOO_MANY_REQUESTS)

        ser = ChatRequestSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        data = ser.validated_data

        user = request.user if request.user.is_authenticated else None
        conv = get_or_create_conversation(user=user, session_key=_get_session_key(request))

        service = ConversationService(conv)

        if data["stream"]:
            def event_stream():
                try:
                    for event in service.send(data["message"], stream=True):
                        yield f"data: {json.dumps(event, ensure_ascii=False)}\n\n"
                except Exception as exc:
                    logger.exception("Stream error")
                    yield f"data: {json.dumps({'type': 'error', 'message': str(exc)})}\n\n"
            return StreamingHttpResponse(event_stream(),
                                          content_type="text/event-stream")

        # Sync-режим: збираємо всі події, повертаємо фінальне повідомлення + tool-calls
        final_text = ""
        tool_events = []
        for event in service.send(data["message"], stream=False):
            if event["type"] == "message":
                final_text = event["content"]
            elif event["type"] == "tool_call":
                tool_events.append(event)

        return Response({
            "conversation_id": conv.id,
            "message": {"role": "assistant", "content": final_text},
            "tool_calls": tool_events,
        })


class ConversationListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        user = request.user if request.user.is_authenticated else None
        if user:
            qs = AIConversation.objects.filter(user=user)
        else:
            qs = AIConversation.objects.filter(session_key=_get_session_key(request))
        return Response(AIConversationSerializer(qs, many=True).data)


class ConversationDetailView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, pk):
        conv = self._get_conv(request, pk)
        if not conv:
            return Response({"error": "Not found"}, status=404)
        return Response(AIConversationSerializer(conv).data)

    def delete(self, request, pk):
        conv = self._get_conv(request, pk)
        if not conv:
            return Response({"error": "Not found"}, status=404)
        conv.delete()
        return Response(status=204)

    def _get_conv(self, request, pk):
        qs = AIConversation.objects.filter(pk=pk)
        if request.user.is_authenticated:
            return qs.filter(user=request.user).first()
        return qs.filter(session_key=_get_session_key(request)).first()


class NewConversationView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        if request.user.is_authenticated:
            # Архівуємо стару, створюємо нову
            conv = AIConversation.objects.create(user=request.user)
        else:
            conv = AIConversation.objects.create(session_key=_get_session_key(request))
        return Response({"id": conv.id})


class HealthView(APIView):
    permission_classes = [AllowAny]
    def get(self, request):
        return Response({
            "enabled": getattr(settings, "AI_FEATURES_ENABLED", True),
            "provider": getattr(settings, "LLM_PROVIDER", "openai"),
        })