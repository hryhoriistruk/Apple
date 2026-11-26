const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

export type AIToolCall = {
    type: "tool_call";
    name: string;
    arguments: Record<string, unknown>;
    result: { ok?: boolean; data?: any; error?: string };
};

export type ChatResponse = {
    conversation_id: number;
    message: { role: "assistant"; content: string };
    tool_calls: AIToolCall[];
};

export type ChatRequest = {
    message: string;
    conversation_id?: number | null;
    stream?: boolean;
    image?: string;
};

function getCsrfToken(): string {
    if (typeof document === "undefined") return "";
    const m = document.cookie.match(/csrftoken=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : "";
}

export async function sendChat(payload: ChatRequest): Promise<ChatResponse> {
    const res = await fetch(`${API_BASE}/api/ai/chat/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCsrfToken(),
        },
        credentials: "include",
        // Не дозволяємо fetch автоматично йти за 301 на https:// (бо runserver не HTTPS)
        redirect: "manual",
        body: JSON.stringify(payload),
    });

    if (res.type === "opaqueredirect" || (res.status >= 300 && res.status < 400)) {
        throw new Error(
            "Backend повернув редирект. Перевірте, що DJANGO_DEBUG=1 (або вимкніть SECURE_SSL_REDIRECT)."
        );
    }

    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
            `AI error ${res.status}${text ? `: ${text.slice(0, 200)}` : ""}`
        );
    }
    return res.json();
}

export type StreamEvent =
    | { type: "delta"; content: string }
    | { type: "tool_call"; name: string; arguments: any; result: any }
    | { type: "message"; content: string }
    | { type: "error"; message: string }
    | { type: "done" };

export async function* streamChat(
    payload: ChatRequest,
    signal?: AbortSignal
): AsyncGenerator<StreamEvent> {
    const res = await fetch(`${API_BASE}/api/ai/chat/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": getCsrfToken(),
            Accept: "text/event-stream",
        },
        credentials: "include",
        body: JSON.stringify({ ...payload, stream: true }),
        signal,
    });
    if (!res.ok || !res.body) throw new Error(`Stream failed: ${res.status}`);

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop() || "";
        for (const part of parts) {
            const line = part.trim();
            if (!line.startsWith("data:")) continue;
            const json = line.slice(5).trim();
            if (!json) continue;
            try {
                yield JSON.parse(json) as StreamEvent;
            } catch {
                /* ignore malformed */
            }
        }
    }
}

export async function newConversation(): Promise<{ id: number }> {
    const res = await fetch(`${API_BASE}/api/ai/conversations/new/`, {
        method: "POST",
        headers: { "X-CSRFToken": getCsrfToken() },
        credentials: "include",
        redirect: "manual",
    });
    if (res.type === "opaqueredirect" || (res.status >= 300 && res.status < 400)) {
        throw new Error("Backend редиректить — перевірте DEBUG=1 у Django");
    }
    if (!res.ok) throw new Error("Не вдалося створити розмову");
    return res.json();
}

export async function getHealth(): Promise<{
    enabled: boolean;
    provider: string;
}> {
    try {
        const res = await fetch(`${API_BASE}/api/ai/health/`, {
            credentials: "include",
            redirect: "manual",
        });
        // 301/302 = backend редиректить (DEBUG=0) → вважаємо вимкненим
        if (res.type === "opaqueredirect" || (res.status >= 300 && res.status < 400)) {
            return { enabled: false, provider: "redirect" };
        }
        if (!res.ok) return { enabled: false, provider: "error" };
        return res.json();
    } catch {
        return { enabled: false, provider: "offline" };
    }
}