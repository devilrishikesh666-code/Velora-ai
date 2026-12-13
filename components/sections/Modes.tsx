import Link from "next/link";
import SpotlightCard from "@/components/effects/SpotlightCard";
import Icon, { type IconName } from "@/components/ui/Icon";
import { MODES } from "@/lib/constants";
import type { ModeId } from "@/lib/types";

const MODE_ICONS: Record<ModeId, IconName> = { companion: "spark", coder: "code", writer: "pen", mentor: "star" };

export default function Modes() {
  return (
    <section id="modes" className="vl-section">
      <div className="vl-container">
        <div className="vl-section-head">
          <p className="vl-eyebrow">Modes</p>
          <h2 className="vl-h2">One Velora. Four temperaments.</h2>
          <p className="vl-lead">Switch personality mid-conversation. The memory stays; the mood changes.</p>
        </div>
        <div className="vl-grid vl-grid--4">
          {MODES.map((mode) => (
            <SpotlightCard key={mode.id} className="vl-mode-card">
              <div className="vl-card__icon"><Icon name={MODE_ICONS[mode.id]} size={24} /></div>
              <h3>{mode.name}</h3>
              <p className="vl-tagline">{mode.tagline}</p>
              <p>{mode.description}</p>
              <Link href="/chat" className="vl-btn vl-btn--ghost vl-btn--sm" style={{ justifySelf: "start", marginTop: 10 }}>
                Try {mode.name} <Icon name="arrow" size={15} />
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
