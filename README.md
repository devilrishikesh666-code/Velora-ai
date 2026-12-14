# Velora

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](LICENSE)

**Velora is a cinematic AI assistant** — a premium, dark, gold-accented web experience built with Next.js 14 and TypeScript. Talk to Velora by typing or by voice, switch between four focused modes, hear spoken replies, and manage the assistant from a private owner dashboard protected by two-step login.

> **Honest cost note:** Velora is not unlimited and it is not free to run. Chat needs **your own** OpenRouter or OpenAI API key, set privately in your hosting environment. Every message uses your provider quota and may cost money depending on the model you choose. Live chat has not been tested without a key, because without a key the chat endpoint intentionally returns `503`.

## Features

- **Cinematic landing page** — a premium introduction to Velora with a clear path into chat.
- **Chat at `/chat`** — streaming-feel conversation UI with suggestion chips and local conversation history stored in your browser.
- **Voice in, voice out** — speech input through the Web Speech API (where the browser supports it) and spoken replies through speech synthesis.
- **Four modes** — `companion`, `coder`, `writer`, and `mentor`, each with its own tone and system guidance.
- **Server-side chat** — OpenRouter first, OpenAI as fallback. Keys never reach the browser.
- **Server JSON memory** — lightweight fact extraction so Velora can remember useful details across conversations.
- **Owner dashboard at `/owner`** — two-step login (owner token + TOTP code) for status and memory management.
- **Security basics done properly** — security headers, rate limits, signed owner session, and no secrets in the repository.

## Quick start

```bash
npm install
cp .env.example .env.local   # if present; otherwise create .env.local yourself
npm run dev
```

Then open <http://localhost:3000>.

Before chat will answer, add at least one provider key to `.env.local` (see the table below) and restart the dev server. For the owner dashboard, run:

```bash
npm run owner:setup
```

That prints a TOTP secret and an `otpauth://` URL to add to an authenticator app. Full walkthrough: [docs/SETUP.md](docs/SETUP.md).

## Environment variables

Set these privately — in `.env.local` locally, or in your host's environment settings in production. Never commit real values.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `OPENROUTER_API_KEY` | One provider key required for chat | — | Primary chat provider |
| `OPENROUTER_MODEL` | No | `openrouter/auto` | OpenRouter model id |
| `OPENAI_API_KEY` | One provider key required for chat | — | Fallback chat provider |
| `OPENAI_MODEL` | No | `gpt-4.1-mini` | OpenAI model id |
| `OWNER_DASHBOARD_TOKEN` | Yes, for `/owner` | — | First step of owner login; use a long random value |
| `OWNER_TOTP_SECRET` | Yes, for `/owner` | — | TOTP secret from `npm run owner:setup` |

Do **not** set `PORT` on Render — the platform provides it.

If neither provider key is set, `POST /api/chat` returns `503` with an explanatory error instead of pretending to work.

## Deployment summary

Velora is designed to deploy on [Render](https://render.com/) as a Web Service:

- **Root Directory:** *(blank)*
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Instance:** Free (or any paid tier)
- **Environment variables:** add each one privately in the Render dashboard; do not set `PORT`

Step-by-step guide: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). After deploying, verify `GET /api/health` on your live URL.

## Project structure

```text
velora-ai/
├── app/                  # Next.js App Router pages and API routes
│   ├── page.tsx          # Landing page
│   ├── chat/             # Chat experience
│   ├── owner/            # Owner dashboard
│   └── api/              # chat, health, owner endpoints
├── components/           # UI components
├── lib/                  # Server logic: providers, memory, auth, limits
├── docs/                 # Setup, deployment, security, API, design docs
├── public/               # favicon.svg, og-image.svg
├── .github/              # CI workflow and issue/PR templates
├── README.md
└── LICENSE
```

## Documentation

- [Setup](docs/SETUP.md) — get a provider key, run locally, set up the owner login
- [Deployment](docs/DEPLOYMENT.md) — Render, step by step
- [Security](docs/SECURITY.md) — owner login, key protection, rate limits, headers
- [API reference](docs/API.md) — endpoints and request/response shapes
- [Design system](docs/DESIGN-SYSTEM.md) — palette, typography, motion, anti-patterns
- [Prompting guide](docs/PROMPTING.md) — how to talk to Velora and use the four modes
- [Troubleshooting](docs/TROUBLESHOOTING.md) — common problems and fixes
- [FAQ](docs/FAQ.md) — honest answers on cost, quotas, and privacy

## Security summary

- Provider keys and owner secrets live only in private environment variables.
- The owner dashboard requires both `OWNER_DASHBOARD_TOKEN` and a rotating TOTP code.
- API routes are rate-limited and responses carry security headers.
- See [docs/SECURITY.md](docs/SECURITY.md) and [SECURITY.md](SECURITY.md) for details and reporting.

## Design inspiration

Velora's design was inspired by principles from these projects. All Velora code is original; no component code was copied.

- [taste-skill](https://github.com/Leonxlnx/taste-skill) — anti-generic, premium frontend taste
- [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) — systematic palettes, typography, and UX rules
- [design-motion-principles](https://github.com/kylezantos/design-motion-principles) — purposeful motion, not decoration
- [impeccable](https://github.com/pbakaus/impeccable) — design vocabulary, critique, and polish
- [unlumen UI](https://ui.unlumen.com/) — thoughtful animated primitives
- [SmoothUI](https://smoothui.dev/) — smooth motion components
- [Magic UI](https://magicui.design/) — animated landing-page effects
- [RetroUI](https://retroui.dev/) — bold, confident component styling

See [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) for what was taken from each.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first. Never include real API keys, tokens, or TOTP secrets in issues, commits, or screenshots.

## License

[MIT](LICENSE) — Copyright (c) 2026 Rishikesh

---

**Made by Rishikesh**
