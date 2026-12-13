import Orb from "@/components/effects/Orb";
import GradientText from "@/components/ui/GradientText";
import ShimmerButton from "@/components/ui/ShimmerButton";
import Icon from "@/components/ui/Icon";

export default function Cta() {
  return (
    <section className="vl-section" style={{ overflow: "hidden" }}>
      <Orb />
      <div className="vl-container vl-cta" style={{ position: "relative", zIndex: 2 }}>
        <p className="vl-eyebrow">Your move</p>
        <h2 className="vl-h-display">The stage is lit.<br /><GradientText>Say hello to Velora.</GradientText></h2>
        <ShimmerButton href="/chat">Start the conversation <Icon name="arrow" size={18} /></ShimmerButton>
      </div>
    </section>
  );
}
