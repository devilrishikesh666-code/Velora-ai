"use client";
import { useEffect, useRef, useState } from "react";
import { MODES } from "@/lib/constants";
import type { ModeId } from "@/lib/types";
import { useChat } from "@/hooks/useChat";
import { useSpeech } from "@/hooks/useSpeech";
import { useLocalHistory, type Conversation } from "@/hooks/useLocalHistory";
import Icon from "@/components/ui/Icon";
import Orb from "@/components/effects/Orb";
import MessageBubble from "./MessageBubble";
import Composer from "./Composer";
import SuggestionChips from "./SuggestionChips";
import TypingIndicator from "./TypingIndicator";
import HistorySidebar from "./HistorySidebar";

export default function ChatWindow() {
  const chat = useChat();
  const speech = useSpeech();
  const history = useLocalHistory();
  const [draft, setDraft] = useState("");
  const [spoken, setSpoken] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const activeIdRef = useRef<string | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [chat.messages, chat.loading]);

  async function submit(text: string) {
    const value = text.trim();
    if (!value || chat.loading) return;
    setDraft("");
    const reply = await chat.send(value);
    if (reply && spoken) speech.speak(reply);
  }

  useEffect(() => {
    if (chat.messages.length > 0 && !chat.loading) {
      activeIdRef.current = history.save(chat.messages, activeIdRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chat.messages, chat.loading]);

  function newChat() {
    speech.stop();
    activeIdRef.current = null;
    history.setActiveId(null);
    chat.reset();
    setDraft("");
  }
  function selectConversation(conv: Conversation) {
    speech.stop();
    activeIdRef.current = conv.id;
    history.setActiveId(conv.id);
    chat.reset(conv.messages);
  }

  return (
    <div className="vl-chat-layout">
      <HistorySidebar
        conversations={history.conversations}
        activeId={history.activeId}
        onSelect={selectConversation}
        onNew={newChat}
        onClear={() => { history.clear(); newChat(); }}
      />
      <section className="vl-chat-window" aria-label="Chat with Velora">
        <div className="vl-chat-head">
          <div className="vl-mode-picker" role="group" aria-label="Choose a mode">
            {MODES.map((m) => (
              <button key={m.id} type="button" className="vl-mode-btn" aria-pressed={chat.mode === m.id}
                title={m.tagline} onClick={() => chat.setMode(m.id as ModeId)}>
                {m.name}
              </button>
            ))}
          </div>
          <button type="button" className="vl-icon-btn" aria-pressed={spoken}
            aria-label={spoken ? "Turn off spoken replies" : "Turn on spoken replies"}
            onClick={() => { if (spoken) speech.stop(); setSpoken((v) => !v); }}>
            <Icon name="volume" size={16} /> {spoken ? "Voice on" : "Voice off"}
          </button>
        </div>

        <div className="vl-messages" ref={scrollRef} aria-live="polite" aria-label="Messages">
          {chat.messages.length === 0 ? (
            <div className="vl-empty-chat" style={{ position: "relative", overflow: "hidden" }}>
              <Orb />
              <div style={{ position: "relative", zIndex: 2, display: "grid", justifyItems: "center", gap: 14 }}>
                <h2 className="vl-h2" style={{ fontSize: "2rem" }}>Hello, I am Velora.</h2>
                <p>Pick a mode, tap a suggestion, or just start talking. I am listening.</p>
              </div>
            </div>
          ) : (
            chat.messages.map((m) => <MessageBubble key={m.id} message={m} />)
          )}
          {chat.loading ? <TypingIndicator /> : null}
        </div>

        {chat.error ? (
          <div style={{ padding: "0 24px 16px" }}>
            <p className="vl-error" role="alert">{chat.error}</p>
          </div>
        ) : null}

        {chat.messages.length === 0 ? <SuggestionChips onPick={(t) => void submit(t)} disabled={chat.loading} /> : null}
        <Composer value={draft} onChange={setDraft} onSend={() => void submit(draft)} loading={chat.loading} />
        {chat.meta ? (
          <p style={{ padding: "0 24px 16px", fontSize: ".74rem", color: "var(--vl-faint)" }}>
            Powered by {chat.meta.provider} · {chat.meta.model}
          </p>
        ) : null}
      </section>
    </div>
  );
}
