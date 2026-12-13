const STEPS = [
  { title: "Open the stage", text: "No sign-up wall. Tap Chat and Velora is already listening, in whichever mode fits your mood." },
  { title: "Talk or type", text: "Use your voice or your keyboard. Ask, brainstorm, debug, draft — she answers in character, in seconds." },
  { title: "She remembers", text: "The details that matter are kept in private memory, ready for the next scene of your story." },
];
export default function HowItWorks() {
  return (
    <section className="vl-section" style={{ background: "var(--vl-bg-2)", borderBlock: "1px solid var(--vl-line-soft)" }}>
      <div className="vl-container">
        <div className="vl-section-head">
          <p className="vl-eyebrow">How it works</p>
          <h2 className="vl-h2">Three beats. That is all.</h2>
        </div>
        <div className="vl-grid vl-grid--3">
          {STEPS.map((s, i) => (
            <article className="vl-card" key={s.title}>
              <div className="vl-step__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
