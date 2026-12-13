import type { MemoryFact } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function MemoryPanel({ facts }: { facts: MemoryFact[] }) {
  return (
    <section className="vl-card" aria-label="Memory facts">
      <h3>What Velora remembers</h3>
      {facts.length === 0 ? (
        <p>No facts stored yet. As conversations happen, the details that matter will gather here.</p>
      ) : (
        <ul className="vl-list" style={{ marginTop: 16 }}>
          {facts.map((fact) => (
            <li key={fact.key}>
              <strong style={{ textTransform: "capitalize" }}>{fact.key.replace(/[_-]+/g, " ")}:</strong>{" "}
              {fact.value}
              <span style={{ display: "block", fontSize: ".8rem", color: "var(--vl-faint)" }}>
                Updated {formatDate(fact.updatedAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
