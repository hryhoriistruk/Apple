"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Send, Paperclip, Plus, AlertCircle } from "lucide-react";
import { MessageBubble, UIMessage } from "@/components/ai/MessageBubble";
import { sendChat, newConversation, getHealth } from "@/lib/api/ai";

const STORAGE_KEY = "lokyne_ai_conversation_id";

function makeWelcome(): UIMessage {
  return {
    id: "welcome",
    role: "assistant",
    content:
        "Привіт! Я ваш AI-помічник з покупок LOKYNEX. Розкажіть, що шукаєте, який у вас бюджет і як плануєте використовувати пристрій — я підберу найкращі варіанти з реального каталогу.",
    timestamp: new Date(),
  };
}

function AIShoppingInner() {
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMessages([makeWelcome()]);
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) setConversationId(parseInt(saved));
    getHealth()
        .then((h) => setAiEnabled(h.enabled))
        .catch(() => setAiEnabled(false));
  }, []);

  useEffect(() => {
    if (conversationId !== null) {
      sessionStorage.setItem(STORAGE_KEY, String(conversationId));
    }
  }, [conversationId]);

  const handleNewConversation = async () => {
    try {
      const { id } = await newConversation();
      setConversationId(id);
      setMessages([makeWelcome()]);
      setError(null);
      setImage(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleImage = async (file: File) => {
    if (!file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Зображення занадто велике (макс. 5MB)");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSend = async () => {
    if ((!input.trim() && !image) || isLoading) return;

    const userContent = input.trim() || "Що на цьому фото?";
    const userMsg: UIMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: userContent,
      timestamp: new Date(),
    };
    const assistantMsg: UIMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      content: "",
      toolCalls: [],
      timestamp: new Date(),
      pending: true,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
    const sentImage = image;
    setImage(null);
    setIsLoading(true);
    setError(null);

    try {
      const payload = {
        message: userContent,
        conversation_id: conversationId,
        ...(sentImage ? { image: sentImage } : {}),
      };
      const res = await sendChat(payload);
      setConversationId(res.conversation_id);
      setMessages((prev) =>
          prev.map((m) =>
              m.id === assistantMsg.id
                  ? {
                    ...m,
                    pending: false,
                    content: res.message.content,
                    toolCalls: res.tool_calls,
                  }
                  : m
          )
      );
    } catch (e: any) {
      setError(e.message || "Помилка з'єднання з AI");
      setMessages((prev) => prev.filter((m) => m.id !== assistantMsg.id));
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    "Мені потрібен MacBook для програмування",
    "Найкращий iPhone для фото до 60000 ₴",
    "iPad для навчання в університеті",
    "Apple Watch для фітнесу",
    "Збери екосистему навколо iPhone 15",
  ];

  return (
      <>
        <Header />
        <main className="bg-porcelain min-h-screen">
          <div className="shell py-8">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <Sparkles size={28} className="text-steel" />
                  <h1 className="font-serif text-display-lg">
                    AI Shopping Assistant
                  </h1>
                </div>
                <Button variant="outline" onClick={handleNewConversation}>
                  <Plus size={16} className="mr-2" />
                  Нова розмова
                </Button>
              </div>
              <p className="text-slate mb-8">
                Опишіть свої потреби — я підберу пристрої з реального каталогу
                LOKYNEX.
              </p>

              {!aiEnabled && (
                  <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-4 flex items-center gap-2 text-red-800">
                    <AlertCircle size={16} />
                    AI-сервіс тимчасово недоступний. Магазин працює у звичайному
                    режимі.
                  </div>
              )}

              <div className="bg-paper rounded-lg border border-hairline overflow-hidden mb-4">
                <div className="h-[520px] overflow-y-auto p-6 space-y-4">
                  {messages.map((message) => (
                      <MessageBubble key={message.id} message={message} />
                  ))}
                </div>

                <div className="border-t border-hairline p-4 space-y-3">
                  {image && (
                      <div className="flex items-center gap-2 text-sm text-slate">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={image}
                            alt="upload"
                            className="h-16 w-16 object-cover rounded border border-hairline"
                        />
                        <span>Зображення додано</span>
                        <button
                            onClick={() => setImage(null)}
                            className="text-red-600 underline"
                        >
                          Прибрати
                        </button>
                      </div>
                  )}
                  <div className="flex gap-2">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) =>
                            e.target.files?.[0] && handleImage(e.target.files[0])
                        }
                    />
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isLoading || !aiEnabled}
                        title="Завантажити фото"
                    >
                      <Paperclip size={18} />
                    </Button>
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                          }
                        }}
                        placeholder="Розкажіть, що шукаєте..."
                        className="flex-1"
                        disabled={isLoading || !aiEnabled}
                    />
                    <Button
                        onClick={handleSend}
                        disabled={
                            (!input.trim() && !image) || isLoading || !aiEnabled
                        }
                        size="icon"
                    >
                      <Send size={20} />
                    </Button>
                  </div>
                  {error && (
                      <p className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle size={12} /> {error}
                      </p>
                  )}
                </div>
              </div>

              {messages.length <= 1 && (
                  <div className="mb-8">
                    <p className="text-sm text-slate mb-3">Спробуйте запитати:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickPrompts.map((p) => (
                          <button
                              key={p}
                              onClick={() => setInput(p)}
                              disabled={isLoading || !aiEnabled}
                              className="px-4 py-2 rounded-full border border-hairline bg-paper text-sm text-graphite hover:border-steel transition-colors disabled:opacity-50"
                          >
                            {p}
                          </button>
                      ))}
                    </div>
                  </div>
              )}

              <Badge tone="outline" className="mt-6 bg-paper block text-center">
                AI аналізує реальний каталог LOKYNEX · Не приймає оплату
                автоматично
              </Badge>
            </div>
          </div>
        </main>
        <Footer />
      </>
  );
}

// Вимикаємо SSR для цієї сторінки — це чат, SSR не потрібен
const AIShoppingPage = dynamic(() => Promise.resolve(AIShoppingInner), {
  ssr: false,
});

export default function Page() {
  return <AIShoppingPage />;
}