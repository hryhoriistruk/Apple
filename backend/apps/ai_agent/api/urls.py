from django.urls import path
from .views import (
    ChatView, ConversationListView, ConversationDetailView,
    NewConversationView, HealthView,
)

urlpatterns = [
    path("chat/", ChatView.as_view(), name="ai-chat"),
    path("conversations/", ConversationListView.as_view(), name="ai-conversations"),
    path("conversations/<int:pk>/", ConversationDetailView.as_view(), name="ai-conversation-detail"),
    path("conversations/new/", NewConversationView.as_view(), name="ai-conversation-new"),
    path("health/", HealthView.as_view(), name="ai-health"),
]