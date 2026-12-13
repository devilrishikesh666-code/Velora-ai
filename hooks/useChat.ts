"use client";
import { useCallback, useRef, useState } from "react";
import type { ChatMessage, ModeId } from "@/lib/types";
import { LIMITS } from "@/lib/constants";
import { uid } from "@/lib/format";

interface ChatResponse { reply?: string; provider?: string; model?: string; error?: string }

export function useChat(initialMode: ModeId = "companion") {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [mode, setMode] = useState<ModeId>(initialMode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [meta, setMeta] = useState<{ provider: string; model: string } | null>(null);
  const busyRef = useRef(false);

  const send = useCallback(async (raw: string): Promise<string | null> => {
    const content = raw.trim().slice(0, LIMITS.maxMessageChars);
    if (!content || busyRef.current) return null;
    busyRef.current = true;
    setError(null); setLoading(true);
    const userMsg: ChatMessage = { id: uid(), role: "user", content, createdAt: Date.now() };
    const history = [...messages, userMsg].slice(-LIMITS.maxMessages);
    setMessages(history);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.map((m) => ({ role: m.role, content: m.content })), mode }),
      });
      const data = (await res.json().catch(() => ({}))) as ChatResponse;
      if (!res.ok || !data.reply) {
        if (res.status === 503) throw new Error("Velora is not connected yet. Add your API key in the hosting settings, then try again.");
        throw new Error(data.error ?? "Something went wrong. Please try again in a moment.");
      }
      const reply: ChatMessage = { id: uid(), role: "assistant", content: data.reply, createdAt: Date.now() };
      setMessages((prev) => [...prev, reply].slice(-LIMITS.maxMessages));
      if (data.provider && data.model) setMeta({ provider: data.provider, model: data.model });
      return data.reply;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error. Check your connection and try again.");
      return null;
    } finally {
      busyRef.current = false; setLoading(false);
    }
  }, [messages, mode]);

  const reset = useCallback((next: ChatMessage[] = []) => { setMessages(next); setError(null); }, []);
  return { messages, setMessages, mode, setMode, loading, error, setError, meta, send, reset };
}
export default useChat;
