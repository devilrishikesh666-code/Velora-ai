import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Separator from "@/components/ui/Separator";
import GradientText from "@/components/ui/GradientText";
import { SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="vl-footer">
      <div className="vl-container">
        <Separator pixel />
        <div className="vl-footer__grid" style={{ marginTop: 48 }}>
          <div>
            <Link href="/" className="vl-logo" aria-label="Velora home"><Icon name="logo" size={28} /><span>Velora</span></Link>
            <p style={{ color: "var(--vl-muted)", marginTop: 16, maxWidth: "38ch" }}>{SITE.tagline}</p>
          </div>
          <nav aria-label="Explore">
            <h4>Explore</h4>
            <div className="vl-footer__links">
              <Link href="/#features">Features</Link>
              <Link href="/#modes">Modes</Link>
              <Link href="/#pricing">Pricing</Link>
              <Link href="/#faq">FAQ</Link>
            </div>
          </nav>
          <nav aria-label="Velora">
            <h4>Velora</h4>
            <div className="vl-footer__links">
              <Link href="/chat">Chat</Link>
              <Link href="/owner">Owner dashboard</Link>
            </div>
          </nav>
        </div>
        <div className="vl-footer__credit">
          <span className="vl-footer__signature"><GradientText>{SITE.credit}</GradientText></span>
          <span>Velora — a cinematic AI assistant.</span>
        </div>
      </div>
    </footer>
  );
}
