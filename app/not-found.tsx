import Link from "next/link";
import PixelBadge from "@/components/ui/PixelBadge";

export default function NotFound() {
  return (
    <section className="vl-section vl-loading">
      <div className="vl-container" style={{ display: "grid", justifyItems: "center", gap: 22 }}>
        <PixelBadge>404</PixelBadge>
        <h1 className="vl-h2">This scene does not exist.</h1>
        <p className="vl-lead">The page you are looking for drifted off set. Head back to the beginning.</p>
        <Link className="vl-btn vl-btn--gold" href="/">Return home</Link>
      </div>
    </section>
  );
}
