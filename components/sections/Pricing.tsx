import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";

const TIERS = [
  { name: "Free", price: "$0", note: "forever", featured: false, cta: "Start free", features: ["All four modes", "Voice input and spoken replies", "On-device chat history", "Community support"] },
  { name: "Pro", price: "$9", note: "per month", featured: true, cta: "Go Pro", features: ["Everything in Free", "Longer memory and context", "Priority, faster replies", "Early access to new modes"] },
  { name: "Owner", price: "Yours", note: "self-hosted", featured: false, cta: "Owner sign in", features: ["Your own API key, your rules", "Private memory dashboard", "Two-factor owner login", "Full control, no middleman"] },
];

export default function Pricing() {
  return (
    <section id="pricing" className="vl-section">
      <div className="vl-container">
        <div className="vl-section-head">
          <p className="vl-eyebrow">Pricing</p>
          <h2 className="vl-h2">Simple, honest tiers.</h2>
          <p className="vl-lead">Illustrative pricing while Velora is in preview — the Owner tier is real today: bring your own key and run it yourself.</p>
        </div>
        <div className="vl-grid vl-grid--3">
          {TIERS.map((t) => (
            <article key={t.name} className={`vl-card vl-price-card${t.featured ? " vl-price-card--featured" : ""}`}>
              <div className="vl-row vl-row--between"><h3>{t.name}</h3>{t.featured ? <Badge>Most loved</Badge> : null}</div>
              <p><span className="vl-price">{t.price}</span> <span style={{ color: "var(--vl-faint)" }}>{t.note}</span></p>
              <ul>
                {t.features.map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}
              </ul>
              <Link href={t.name === "Owner" ? "/owner" : "/chat"} className={`vl-btn ${t.featured ? "vl-btn--gold vl-shimmer" : "vl-btn--ghost"}`}>{t.cta}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
