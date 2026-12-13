import Link from "next/link";
import Orb from "@/components/effects/Orb";
import GridPattern from "@/components/effects/GridPattern";
import Particles from "@/components/effects/Particles";
import NumberTicker from "@/components/effects/NumberTicker";
import GradientText from "@/components/ui/GradientText";
import ShimmerButton from "@/components/ui/ShimmerButton";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="vl-hero">
      <GridPattern />
      <Orb />
      <Particles />
      <div className="vl-container vl-hero__inner">
        {/* Designer signature — first thing a visitor sees */}
        <p className="vl-signature" aria-label={SITE.credit}>
          <span className="vl-pixel-dot" aria-hidden="true" />
          <span className="vl-signature__label">Made by</span>
          <span className="vl-signature__name">Rishikesh</span>
          <Icon name="spark" size={18} />
        </p>
        <h1 className="vl-h-display vl-fade-up vl-fade-up-1">
          An AI with a <GradientText>cinematic</GradientText> soul.
        </h1>
        <p className="vl-lead vl-fade-up vl-fade-up-2" style={{ textAlign: "center" }}>
          {SITE.tagline} Velora converses, codes, writes and mentors — with voice,
          memory, and a stage presence worthy of the golden hour.
        </p>
        <div className="vl-hero__cta vl-fade-up vl-fade-up-3">
          <ShimmerButton href="/chat">Start chatting <Icon name="arrow" size={18} /></ShimmerButton>
          <Link href="/#modes" className="vl-btn vl-btn--ghost">Meet the modes</Link>
        </div>
        <div className="vl-stats vl-fade-up vl-fade-up-3" aria-label="Velora at a glance">
          <div className="vl-stat"><div className="vl-stat__num"><NumberTicker value={4} /></div><div className="vl-stat__label">Personalities</div></div>
          <div className="vl-stat"><div className="vl-stat__num"><NumberTicker value={24} suffix="/7" /></div><div className="vl-stat__label">Always awake</div></div>
          <div className="vl-stat"><div className="vl-stat__num"><NumberTicker value={100} suffix="%" /></div><div className="vl-stat__label">Yours to own</div></div>
        </div>
      </div>
    </section>
  );
}
