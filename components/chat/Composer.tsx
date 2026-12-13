"use client";
import { useRef, type KeyboardEvent } from "react";
import Icon from "@/components/ui/Icon";
import Textarea from "@/components/ui/Textarea";
import VoiceButton from "./VoiceButton";
import { LIMITS } from "@/lib/constants";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  loading: boolean;
}
export default function Composer({ value, onChange, onSend, loading }: Props) {
  const ref = useRef<HTMLTextAreaElement | null>(null);
  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSend(); }
  }
  function onTranscript(text: string) {
    onChange((value ? `${value} ${text}` : text).slice(0, LIMITS.maxMessageChars));
    ref.current?.focus();
  }
  return (
    <form className="vl-composer" onSubmit={(e) => { e.preventDefault(); onSend(); }}>
      <VoiceButton onTranscript={onTranscript} disabled={loading} />
      <div style={{ flex: 1, display: "grid", gap: 4 }}>
        <label className="vl-sr-only" htmlFor="velora-composer">Message Velora</label>
        <Textarea
          ref={ref}
          id="velora-composer"
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, LIMITS.maxMessageChars))}
          onKeyDown={onKeyDown}
          placeholder="Talk to Velora…  (Enter to send, Shift+Enter for a new line)"
          rows={2}
          maxLength={LIMITS.maxMessageChars}
          aria-describedby="velora-char-count"
        />
        <span id="velora-char-count" style={{ fontSize: ".72rem", color: "var(--vl-faint)", textAlign: "right" }}>
          {value.length}/{LIMITS.maxMessageChars}
        </span>
      </div>
      <button type="submit" className="vl-send-btn" disabled={loading || !value.trim()} aria-label="Send message">
        <Icon name="send" size={22} />
      </button>
    </form>
  );
}
