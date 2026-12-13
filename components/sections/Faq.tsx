"use client";
import { useState } from "react";
import Icon from "@/components/ui/Icon";

const QA = [
  { q: "Who made Velora?", a: "Velora is made by Rishikesh — designed, built and signed by hand, like a film credit. The signature in the hero is the real thing." },
  { q: "Do I need an account to chat?", a: "No. Open the chat and start talking. Your conversation history is stored on your own device, not on a server." },
  { q: "How does voice work?", a: "Tap the microphone and speak; Velora transcribes you in the browser. Turn on spoken replies and she answers aloud with a natural female voice where your browser provides one." },
  { q: "What does Velora remember?", a: "Facts and recent turns you share can be kept in private server memory so conversations feel continuous. The owner can review or clear that memory at any time from the dashboard." },
  { q: "Why does chat say it is not connected?", a: "Velora runs on the owner's own AI provider key. If that key has not been added in the hosting settings yet, chat politely says so instead of failing silently." },
  { q: "Is the pricing real?", a: "Free and Pro are illustrative during preview. Owner is real: host Velora yourself, add your key, and it is entirely yours." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="vl-section" style={{ background: "var(--vl-bg-2)", borderBlock: "1px solid var(--vl-line-soft)" }}>
      <div className="vl-container">
        <div className="vl-section-head" style={{ justifyItems: "center", textAlign: "center" }}>
          <p className="vl-eyebrow">FAQ</p>
          <h2 className="vl-h2">Questions, answered plainly.</h2>
        </div>
        <div className="vl-faq">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className="vl-faq__item" key={item.q}>
                <button type="button" className="vl-faq__q" aria-expanded={isOpen} aria-controls={`faq-panel-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  {item.q}
                  <span style={{ transform: isOpen ? "rotate(45deg)" : "none", transition: "transform .25s", color: "var(--vl-gold)", display: "inline-flex" }}>
                    <Icon name="plus" size={20} />
                  </span>
                </button>
                {isOpen ? <div className="vl-faq__a" id={`faq-panel-${i}`}>{item.a}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
