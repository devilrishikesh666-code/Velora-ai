# Velora Design System

Velora should feel cinematic and premium: near-black space, warm gold light,
calm typography, and motion that means something. This document is the source
of truth for UI decisions. All Velora code is original; the projects listed at
the end inspired principles, not copied components.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--velora-bg` | `#0a0908` | Page background, near-black with warmth |
| `--velora-surface` | `#141210` | Cards, panels, chat bubbles |
| `--velora-surface-2` | `#1d1a16` | Raised surfaces, hover states |
| `--velora-gold` | `#c9a45c` | Primary accent, the Velora "V", key actions |
| `--velora-gold-bright` | `#e8c87e` | Highlights, focus glow, orb core |
| `--velora-text` | `#f3ede2` | Primary text, warm off-white |
| `--velora-muted` | `#a89f8d` | Secondary text, captions |
| `--velora-border` | `rgba(201, 164, 92, 0.22)` | Hairline gold-tinted borders |
| `--velora-danger` | `#e06c5b` | Errors only, used sparingly |

Rules:

- Gold is an accent, not a background flood. Most of the screen stays near-black.
- Never put low-contrast muted text on surface for essential content; check
  contrast for body text.
- No purple/blue "AI gradient" clichés. Warm gold on near-black is the identity.

## Typography

- **Display:** an elegant serif or high-contrast display face for the Velora
  wordmark and hero headings. Large, tight tracking, generous line height.
- **Body/UI:** a clean humanist sans for chat, controls, and docs-like content.
- **Mono:** for code, env var names, and API examples only.
- Scale: hero `clamp(2.75rem, 7vw, 5.5rem)`; section headings `1.75–2.5rem`;
  body `1rem/1.6`; small `0.875rem`. Chat text stays readable on a phone first.

## Spacing and layout

- 4px base unit; common steps `4, 8, 12, 16, 24, 32, 48, 64, 96`.
- Page max width around `72rem`; chat column narrower (`48rem`) for reading.
- Cards: radius `16–24px`, hairline border, soft shadow, no heavy outlines.
- Touch targets at least `44px`. The owner and chat flows must work one-handed
  on a phone.
- Whitespace is a feature. If a section feels busy, remove before adding.

## Motion rules

- Motion communicates state: entering, thinking, listening, speaking, success.
- Durations: micro-interactions `120–200ms`; panel transitions `240–360ms`;
  hero/orb ambience slow and subtle (`6s+` loops, low amplitude).
- Easing: ease-out for entrances, ease-in for exits; no bounce on serious UI.
- The orb/voice indicator may pulse while listening or speaking — and must
  stop when idle.
- Always respect `prefers-reduced-motion`: disable ambient loops and large
  transforms, keep instant state changes.
- Never animate layout in a way that shifts text while reading.

## Components (principles)

- **Suggestion chips:** quiet pills with gold hairline borders; tap targets,
  not tiny links.
- **Mode selector:** four clear options — companion, coder, writer, mentor —
  with the active mode unmistakable without relying on color alone.
- **Chat bubbles:** user and Velora visually distinct by alignment and surface,
  not by loud color.
- **Buttons:** one primary gold action per view; secondary actions are quiet.
- **Forms (owner login):** large fields, clear labels, honest error text, no
  mystery icons.

## Anti-patterns

- Generic purple gradients, glassmorphism everywhere, emoji as UI icons.
- Fake screenshots, fake testimonials, fake metrics, or "unlimited free AI"
  claims anywhere in UI or docs.
- Motion for decoration that loops forever at high intensity.
- Tiny grey text, low contrast, or hover-only essential actions (phones have
  no hover).
- Copying component code from inspiration libraries; implement principles in
  original code.
- Hiding cost/quota honesty: where chat is introduced, the need for the
  operator's own key should not be a surprise.

## Inspiration credits

Design principles were inspired by these projects; Velora's implementation is
original.

- [taste-skill](https://github.com/Leonxlnx/taste-skill) — premium,
  anti-generic frontend taste; one clear art direction instead of defaults.
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) —
  systematic palette/typography choices and UX rules chosen before styling.
- [design-motion-principles](https://github.com/kylezantos/design-motion-principles)
  — purposeful motion with timing/easing discipline and motion audits.
- [impeccable](https://github.com/pbakaus/impeccable) — design vocabulary,
  critique/polish passes, and anti-pattern detection.
- [unlumen UI](https://ui.unlumen.com/) — thoughtful animated primitives with
  restraint.
- [SmoothUI](https://smoothui.dev/) — smooth, physics-feeling micro-motion.
- [Magic UI](https://magicui.design/) — animated landing-page moments (glow,
  beams, reveals) used sparingly.
- [RetroUI](https://retroui.dev/) — bold, confident styling and strong borders
  as a counterweight to softness; Velora takes the confidence, not the retro look.

---

Made by Rishikesh
