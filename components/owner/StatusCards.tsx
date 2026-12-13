import type { OwnerStatus } from "@/lib/types";

function uptime(seconds: number): string {
  if (seconds < 60) return `${Math.floor(seconds)}s`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  return `${Math.floor(seconds / 86400)}d ${Math.floor((seconds % 86400) / 3600)}h`;
}

export default function StatusCards({ status }: { status: OwnerStatus }) {
  const cards = [
    { label: "Provider", value: status.provider || "—" },
    { label: "Model", value: status.model || "—" },
    { label: "API key", value: status.apiKeyConfigured ? "Configured" : "Not set" },
    { label: "Owner lock", value: status.ownerConfigured ? "Configured" : "Not set" },
    { label: "Memory facts", value: String(status.factCount) },
    { label: "Remembered turns", value: String(status.turnCount) },
    { label: "Uptime", value: uptime(status.uptimeSeconds) },
  ];
  return (
    <div className="vl-status-grid" aria-label="Velora status">
      {cards.map((c) => (
        <article className="vl-card" key={c.label} style={{ padding: 24 }}>
          <p className="vl-status__label">{c.label}</p>
          <p className="vl-status__value">{c.value}</p>
        </article>
      ))}
    </div>
  );
}
