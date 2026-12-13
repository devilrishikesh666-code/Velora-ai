"use client";
import { useCallback, useEffect, useState } from "react";
import type { ChatMessage } from "@/lib/types";
import { uid, truncate } from "@/lib/format";

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}

const KEY = "velora-conversations-v1";
const MAX = 30;

function load(): Conversation[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Conversation[]) : [];
  } catch { return []; }
}

export function useLocalHistory() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => { setConversations(load()); }, []);

  const persist = useCallback((next: Conversation[]) => {
    setConversations(next);
    try { window.localStorage.setItem(KEY, JSON.stringify(next.slice(0, MAX))); } catch { /* storage full/blocked */ }
  }, []);

  const save = useCallback((messages: ChatMessage[], id?: string | null): string => {
    const firstUser = messages.find((m) => m.role === "user");
    const title = firstUser ? truncate(firstUser.content, 48) : "New conversation";
    const convId = id ?? uid();
    setConversations((prev) => {
      const rest = prev.filter((c) => c.id !== convId);
      const next = [{ id: convId, title, messages, updatedAt: Date.now() }, ...rest].slice(0, MAX);
      try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    setActiveId(convId);
    return convId;
  }, []);

  const remove = useCallback((id: string) => {
    persist(conversations.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(null);
  }, [conversations, activeId, persist]);

  const clear = useCallback(() => { persist([]); setActiveId(null); }, [persist]);

  return { conversations, activeId, setActiveId, save, remove, clear };
}
export default useLocalHistory;
