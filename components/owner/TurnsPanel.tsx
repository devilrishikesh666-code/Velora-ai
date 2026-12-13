import type { MemoryTurn } from "@/lib/types";
import { formatRelativeTime, truncate } from "@/lib/format";

export default function TurnsPanel({ turns }: { turns: MemoryTurn[] }) {
  return (
    <section className="vl-card" aria-label="Recent turns">
      <h3>Recent turns</h3>
      {turns.length === 0 ? (
        <p>No recent turns in memory yet.</p>
      ) : (
        <ul className="vl-list" style={{ marginTop: 16 }}>
          {turns.map((turn, i) => (
            <li key={`${turn.at}-${i}`}>
              <strong>{turn.role === "assistant" ? "Velora" : "You"}</strong>{" "}
              <span style={{ fontSize: ".8rem", color: "var(--vl-faint)" }}>{formatRelativeTime(turn.at)}</span>
              <span style={{ display: "block" }}>{truncate(turn.content, 220)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
