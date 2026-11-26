from rest_framework import serializers
from apps.ai_agent.models import AIConversation, AIMessage


class AIMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AIMessage
        fields = ["id", "role", "content", "metadata", "created_at"]


class AIConversationSerializer(serializers.ModelSerializer):
    messages = AIMessageSerializer(many=True, read_only=True)
    class Meta:
        model = AIConversation
        fields = ["id", "session_key", "created_at", "updated_at", "messages"]


class ChatRequestSerializer(serializers.Serializer):
    message = serializers.CharField(allow_blank=False, max_length=4000)
    stream = serializers.BooleanField(default=False)
    conversation_id = serializers.IntegerField(required=False, allow_null=True)