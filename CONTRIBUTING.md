# Contributing to Velora

Thanks for helping improve Velora. This is a small, focused project — clear, honest contributions are valued over large ones.

## Before you start

- Read the [README](README.md) and [docs/SETUP.md](docs/SETUP.md).
- Check existing issues before opening a new one.
- For larger changes, open an issue first so the direction can be agreed.

## Local setup

```bash
npm install
npm run dev
```

Chat needs your own OpenRouter or OpenAI key in `.env.local`. Without a key, `/api/chat` returns `503` by design — that is expected, not a bug. Never commit `.env.local` or any real secret.

## Making changes

1. Fork the repository and create a branch from `main`.
2. Keep changes scoped: one fix or feature per pull request.
3. Match the existing style: Next.js 14 App Router, TypeScript, original components.
4. Follow [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) for any UI work — palette, typography, spacing, and motion rules.
5. Update docs and `CHANGELOG.md` when behavior changes.

## Checks before opening a pull request

```bash
npm run typecheck
npm run build
```

CI runs the same checks on push and pull requests to `main`.

## Pull requests

- Describe what changed and why.
- Note anything you could not test (for example, live chat without a provider key).
- Do not include real API keys, owner tokens, TOTP secrets, or personal data in code, screenshots, or logs.

## Reporting bugs

Use the bug report template. Include steps to reproduce, expected vs. actual behavior, browser/device, and any error message — with secrets removed.

## Code of conduct

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

---

Made by Rishikesh
