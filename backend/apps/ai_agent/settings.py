# apps/ai_agent/settings_ai.py (додати у settings)
import os

LLM_PROVIDER = os.environ.get("LLM_PROVIDER", "openai")

OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")
OPENAI_MODEL = os.environ.get("OPENAI_MODEL", "gpt-4o")

ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "")
ANTHROPIC_MODEL = os.environ.get("ANTHROPIC_MODEL", "claude-3-5-sonnet-latest")

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-1.5-pro")

AI_FEATURES_ENABLED = True
AI_MAX_TOOL_ITERATIONS = 8
AI_MAX_HISTORY_MESSAGES = 30
AI_RATE_LIMIT_PER_MINUTE = 20