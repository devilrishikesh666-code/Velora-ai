# Velora Setup

This guide gets Velora running locally, including chat and the owner dashboard.

> **Billing honesty first:** chat is powered by your own OpenRouter or OpenAI
> account. Usage costs money or consumes quota according to that provider's
> pricing. Velora is not unlimited, and there is no bundled free key. Live chat
> cannot be tested until you add a key.

## 1. Prerequisites

- Node.js 20 or newer and npm
- A modern browser (Chrome or Edge recommended for voice input; the Web Speech
  API is not available in every browser)
- An OpenRouter **or** OpenAI account with billing/quota set up

## 2. Get a provider key

### Option A — OpenRouter (primary)

1. Create an account at <https://openrouter.ai/>.
2. Add credit/billing as required by OpenRouter.
3. Create an API key from your account's Keys page.
4. Copy the key somewhere private. You will paste it into `.env.local` only —
   never into code, chat messages, or screenshots.

### Option B — OpenAI (fallback)

1. Create an account at <https://platform.openai.com/>.
2. Add billing so API usage is enabled.
3. Create a secret key from the API keys page.
4. Treat it the same way: private environment only.

You can configure both. Velora tries OpenRouter first and falls back to OpenAI.
If neither key is set, `/api/chat` returns `503`.

## 3. Install and configure

```bash
npm install
```

Create `.env.local` in the project root:

```dotenv
OPENROUTER_API_KEY=your-openrouter-key
OPENROUTER_MODEL=openrouter/auto
OPENAI_API_KEY=your-openai-key
OPENAI_MODEL=gpt-4.1-mini
OWNER_DASHBOARD_TOKEN=a-long-random-value-you-invent
OWNER_TOTP_SECRET=from-owner-setup-below
```

Notes:

- `OPENROUTER_MODEL` defaults to `openrouter/auto`; `OPENAI_MODEL` defaults to
  `gpt-4.1-mini`. Change them only if you know the model id and its pricing.
- `OWNER_DASHBOARD_TOKEN` should be long and random — treat it like a password.
- Never commit `.env.local`. It must stay out of Git.

## 4. Owner setup (two-step login)

Generate the TOTP secret:

```bash
npm run owner:setup
```

It prints:

- a **TOTP secret** — put this in `OWNER_TOTP_SECRET`, and
- an **`otpauth://` URL** — add it to an authenticator app (for example Google
  Authenticator, Microsoft Authenticator, or Authy). Most apps accept scanning a
  QR code generated from the URL, or entering the secret manually.

Keep the secret private. Anyone with both the owner token and a current TOTP
code can open `/owner`.

### On a phone, or without a computer

- **GitHub Codespaces:** open the repository in a Codespace, run
  `npm run owner:setup` in its terminal, then copy the secret into your hosting
  environment variables and add the `otpauth://` URL (or the secret, manually)
  to the authenticator app on your phone.
- **Phone only:** you still need somewhere to run the command once — Codespaces
  in the phone browser works. Add the secret to your authenticator app by
  manual entry if scanning is awkward on one device.
- Do the copy-paste one value at a time, and never send the secret to anyone.

## 5. Run locally

```bash
npm run dev
```

Open <http://localhost:3000>, go to `/chat`, pick a mode, and send a message.
Allow microphone access if you want voice input.

Check the server is healthy:

```bash
curl http://localhost:3000/api/health
```

## 6. Production build (optional local check)

```bash
npm run build
npm start
```

For hosting, follow [DEPLOYMENT.md](DEPLOYMENT.md).

## Next steps

- [Prompting guide](PROMPTING.md) — modes and example prompts
- [Security](SECURITY.md) — how keys and owner login are protected
- [Troubleshooting](TROUBLESHOOTING.md) — if something does not work

---

Made by Rishikesh
