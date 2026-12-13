import SpotlightCard from "@/components/effects/SpotlightCard";
import Icon, { type IconName } from "@/components/ui/Icon";

const FEATURES: { icon: IconName; title: string; text: string }[] = [
  { icon: "voice", title: "A voice, not just text", text: "Speak to Velora and hear her reply aloud, with a warm natural voice chosen automatically in your browser." },
  { icon: "brain", title: "Memory that matters", text: "Velora remembers the facts and moments you share, so every conversation picks up where the last one left off." },
  { icon: "shield", title: "Private by design", text: "Your keys stay on the server, the owner door needs two factors, and your chat history lives on your device." },
  { icon: "code", title: "Code with a co-pilot", text: "From a stubborn bug to a full feature sketch, Coder mode thinks in clean, working, explained code." },
  { icon: "pen", title: "Words with polish", text: "Stories, scripts, captions and essays — Writer mode drafts in your voice and sharpens every line." },
  { icon: "star", title: "Guidance, gently", text: "Mentor mode turns big goals into small next steps, and keeps you honest without ever being harsh." },
];

export default function Features() {
  return (
    <section id="features" className="vl-section">
      <div className="vl-container">
        <div className="vl-section-head">
          <p className="vl-eyebrow">Features</p>
          <h2 className="vl-h2">Built like a film.<br />Works like a friend.</h2>
          <p className="vl-lead">Every detail — the glow, the voice, the memory — exists to make talking to an AI feel human.</p>
        </div>
        <div className="vl-grid vl-grid--3">
          {FEATURES.map((f) => (
            <SpotlightCard key={f.title}>
              <div className="vl-card__icon"><Icon name={f.icon} size={24} /></div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
