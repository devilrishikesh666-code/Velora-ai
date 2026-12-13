# Changelog

All notable changes to Velora are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-13

### Added

- Cinematic landing page introducing Velora.
- Chat experience at `/chat` with suggestion chips and local conversation history.
- Voice input via the Web Speech API and spoken replies via speech synthesis.
- Four assistant modes: companion, coder, writer, and mentor.
- Server-side chat with OpenRouter first (`OPENROUTER_MODEL`, default `openrouter/auto`)
  and OpenAI fallback (`OPENAI_MODEL`, default `gpt-4.1-mini`).
- Honest `503` response from `/api/chat` when no provider key is configured.
- Server JSON memory with lightweight fact extraction.
- Owner dashboard at `/owner` with two-step login: owner token plus TOTP code.
- `npm run owner:setup` to generate the TOTP secret and `otpauth://` URL.
- Security headers and API rate limits.
- Documentation set: setup, deployment, security, API, design system, prompting,
  troubleshooting, and FAQ.
- GitHub CI (typecheck + build), issue templates, and pull request template.
- Original gold-on-near-black favicon and Open Graph title card.

### Notes

- Chat requires the operator's own paid provider key in private hosting
  environment variables. Usage is subject to provider pricing and quotas;
  Velora is not unlimited.
- Live chat is untested without a provider key.

---

Made by Rishikesh
