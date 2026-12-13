import Avatar from "@/components/ui/Avatar";
import BorderBeam from "@/components/effects/BorderBeam";
import PixelBadge from "@/components/ui/PixelBadge";

const EXCHANGE = [
  { role: "user" as const, name: "You", text: "Velora, I have a big launch tomorrow and my head is spinning." },
  { role: "assistant" as const, name: "Velora", text: "Then we slow the film down. Tell me the one thing that must go right tomorrow — we will build the whole day around it, and let the rest be supporting cast." },
  { role: "user" as const, name: "You", text: "The demo. It has to feel effortless." },
  { role: "assistant" as const, name: "Velora", text: "Perfect. Effortless is rehearsed, not lucky. Let us run it three times tonight — once slow, once at speed, once with everything going wrong. Tomorrow, you just press play." },
];

export default function Showcase() {
  return (
    <section className="vl-section vl-showcase">
      <div className="vl-container">
        <div className="vl-section-head" style={{ justifyItems: "center", textAlign: "center" }}>
          <PixelBadge>Live preview</PixelBadge>
          <h2 className="vl-h2">A conversation, mid-scene.</h2>
        </div>
        <BorderBeam>
          <div className="vl-mock" aria-label="Sample conversation with Velora">
            {EXCHANGE.map((m, i) => (
              <div key={i} className={`vl-msg vl-msg--${m.role}`}>
                <Avatar name={m.name} variant={m.role} size={38} />
                <div className="vl-msg__body">
                  <div className="vl-msg__meta">{m.name}</div>
                  <div className="vl-bubble">{m.text}</div>
                </div>
              </div>
            ))}
          </div>
        </BorderBeam>
      </div>
    </section>
  );
}
