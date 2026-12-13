"use client";
import Icon from "@/components/ui/Icon";
import type { Conversation } from "@/hooks/useLocalHistory";
import { formatRelativeTime } from "@/lib/format";

interface Props {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (conv: Conversation) => void;
  onNew: () => void;
  onClear: () => void;
}
export default function HistorySidebar({ conversations, activeId, onSelect, onNew, onClear }: Props) {
  return (
    <aside className="vl-history" aria-label="Conversation history">
      <div className="vl-row vl-row--between">
        <h2 style={{ fontFamily: "var(--vl-font-display)", fontSize: "1.2rem" }}>History</h2>
        <button type="button" className="vl-btn vl-btn--ghost vl-btn--sm" onClick={onNew}>
          <Icon name="plus" size={15} /> New chat
        </button>
      </div>
      {conversations.length === 0 ? (
        <p style={{ color: "var(--vl-faint)", fontSize: ".9rem" }}>Your conversations will appear here, saved only on this device.</p>
      ) : (
        <div style={{ display: "grid", gap: 6 }}>
          {conversations.map((c) => (
            <button key={c.id} type="button" className="vl-history__item" aria-current={c.id === activeId} onClick={() => onSelect(c)}>
              <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.title}</span>
              <span style={{ fontSize: ".74rem", color: "var(--vl-faint)" }}>{formatRelativeTime(c.updatedAt)}</span>
            </button>
          ))}
        </div>
      )}
      {conversations.length > 0 ? (
        <button type="button" className="vl-icon-btn" onClick={onClear} aria-label="Clear all history">
          <Icon name="trash" size={14} /> Clear history
        </button>
      ) : null}
    </aside>
  );
}
