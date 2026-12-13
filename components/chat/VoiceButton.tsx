"use client";
import Icon from "@/components/ui/Icon";
import { useVoice } from "@/hooks/useVoice";

export default function VoiceButton({ onTranscript, disabled }: { onTranscript: (text: string, isFinal: boolean) => void; disabled?: boolean }) {
  const { listening, supported, error, toggle } = useVoice(onTranscript);
  return (
    <span style={{ display: "grid", justifyItems: "center", gap: 4 }}>
      <button
        type="button"
        className="vl-voice-btn"
        aria-pressed={listening}
        aria-label={supported ? (listening ? "Stop voice input" : "Start voice input") : "Voice input not supported in this browser"}
        title={supported ? "Speak to Velora" : "Voice input needs Chrome or Edge"}
        disabled={disabled || !supported}
        onClick={toggle}
      >
        <Icon name="mic" size={22} />
      </button>
      {error ? <span role="alert" style={{ fontSize: ".72rem", color: "var(--vl-danger)", maxWidth: 140, textAlign: "center" }}>{error}</span> : null}
    </span>
  );
}
