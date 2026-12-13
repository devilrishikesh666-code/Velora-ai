"use client";
import { useCallback, useEffect, useState } from "react";
import type { OwnerStatus } from "@/lib/types";
import LoginForm from "@/components/owner/LoginForm";
import StatusCards from "@/components/owner/StatusCards";
import MemoryPanel from "@/components/owner/MemoryPanel";
import TurnsPanel from "@/components/owner/TurnsPanel";
import Button from "@/components/ui/Button";
import PixelBadge from "@/components/ui/PixelBadge";
import Skeleton from "@/components/ui/Skeleton";

type Phase = "checking" | "login" | "dashboard";

export default function OwnerPage() {
  const [phase, setPhase] = useState<Phase>("checking");
  const [status, setStatus] = useState<OwnerStatus | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/owner/status", { cache: "no-store" });
      if (res.status === 401) { setPhase("login"); return; }
      if (res.status === 503) {
        setError("Owner access is not configured yet. Add the owner token and authenticator secret in the hosting settings, then reload.");
        setPhase("login");
        return;
      }
      if (!res.ok) throw new Error("Could not load owner status.");
      setStatus((await res.json()) as OwnerStatus);
      setPhase("dashboard");
    } catch {
      setError("Could not reach the server. Check your connection and reload.");
      setPhase("login");
    }
  }, []);

  useEffect(() => { void loadStatus(); }, [loadStatus]);

  async function logout() {
    setBusy(true);
    try { await fetch("/api/owner/logout"); } catch { /* session may already be gone */ }
    setStatus(null); setNotice(null); setPhase("login"); setBusy(false);
  }

  async function clearMemory() {
    if (!window.confirm("Clear all of Velora's memory? Facts and recent turns will be erased. This cannot be undone.")) return;
    setBusy(true); setError(null); setNotice(null);
    try {
      const res = await fetch("/api/owner/memory", { method: "DELETE" });
      if (res.status === 401) { setPhase("login"); return; }
      if (!res.ok) throw new Error("Could not clear memory. Please try again.");
      setNotice("Memory cleared. Velora starts with a clean slate.");
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not clear memory.");
    } finally { setBusy(false); }
  }

  return (
    <div className="vl-owner-page">
      <div className="vl-container" style={{ display: "grid", gap: 28 }}>
        <div className="vl-section-head" style={{ marginBottom: 0 }}>
          <PixelBadge>Owner only</PixelBadge>
          <h1 className="vl-h2">The control room.</h1>
          <p className="vl-lead">Provider, model, memory and uptime — everything behind the curtain, visible only to the owner.</p>
        </div>

        {error && phase === "dashboard" ? <p className="vl-error" role="alert">{error}</p> : null}
        {notice ? <p className="vl-notice" role="status">{notice}</p> : null}

        {phase === "checking" ? (
          <div style={{ display: "grid", gap: 16 }} role="status" aria-label="Checking owner session">
            <Skeleton height={110} /><Skeleton height={110} />
          </div>
        ) : null}

        {phase === "login" ? (
          <div style={{ display: "grid", gap: 18, justifyItems: "center" }}>
            {error ? <p className="vl-error" role="alert" style={{ maxWidth: 460, width: "100%" }}>{error}</p> : null}
            <LoginForm onSuccess={() => { setError(null); void loadStatus(); }} />
          </div>
        ) : null}

        {phase === "dashboard" && status ? (
          <div className="vl-owner-grid">
            <StatusCards status={status} />
            <div className="vl-grid vl-grid--2">
              <MemoryPanel facts={status.facts} />
              <TurnsPanel turns={status.recentTurns} />
            </div>
            <div className="vl-row">
              <Button variant="ghost" onClick={() => void loadStatus()} disabled={busy}>Refresh status</Button>
              <Button variant="pixel" onClick={() => void clearMemory()} disabled={busy}>Clear memory</Button>
              <Button variant="gold" onClick={() => void logout()} disabled={busy}>Log out</Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
