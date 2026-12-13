"use client";
import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import ShimmerButton from "@/components/ui/ShimmerButton";
import Icon from "@/components/ui/Icon";

export default function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [token, setToken] = useState("");
  const [totp, setTotp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null); setBusy(true);
    try {
      const res = await fetch("/api/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim(), totp: totp.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) { onSuccess(); return; }
      if (res.status === 503) setError("Owner access is not configured yet. Add the owner token and authenticator secret in the hosting settings first.");
      else if (res.status === 401) setError("That token or 6-digit code was not accepted. Check both and try again — codes refresh every 30 seconds.");
      else setError(data.error ?? "Sign-in failed. Please try again.");
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally { setBusy(false); }
  }

  return (
    <form className="vl-card vl-login" onSubmit={submit} aria-label="Owner sign in" style={{ width: "100%" }}>
      <div style={{ display: "grid", justifyItems: "center", gap: 10, textAlign: "center" }}>
        <div className="vl-card__icon" style={{ marginBottom: 0 }}><Icon name="shield" size={24} /></div>
        <h2 className="vl-h2" style={{ fontSize: "1.9rem" }}>Owner door</h2>
        <p style={{ color: "var(--vl-muted)" }}>Two keys, one door: your owner token and the 6-digit code from your authenticator app.</p>
      </div>
      <Input id="owner-token" label="Owner token" type="password" autoComplete="off" required
        value={token} onChange={(e) => setToken(e.target.value)} placeholder="Your private owner token" />
      <Input id="owner-totp" label="6-digit code" type="text" inputMode="numeric" autoComplete="one-time-code"
        pattern="[0-9]{6}" maxLength={6} required value={totp}
        onChange={(e) => setTotp(e.target.value.replace(/\D/g, ""))} placeholder="123456" />
      {error ? <p className="vl-error" role="alert">{error}</p> : null}
      <ShimmerButton type="submit" disabled={busy || !token.trim() || totp.length !== 6}>
        {busy ? "Checking both keys…" : "Enter the dashboard"}
      </ShimmerButton>
    </form>
  );
}
