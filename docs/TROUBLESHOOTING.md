# Velora Troubleshooting

Start with the health check, then find your symptom.

```bash
curl http://localhost:3000/api/health
# or your live URL: curl https://your-velora.onrender.com/api/health
```

## Chat returns 503 / "not configured"

**Cause:** neither `OPENROUTER_API_KEY` nor `OPENAI_API_KEY` is set on the
server. This is intentional — Velora will not fake a reply.

**Fix:** add a provider key privately (`.env.local` locally, Render Environment
in production), then restart/redeploy. See [SETUP.md](SETUP.md) and
[DEPLOYMENT.md](DEPLOYMENT.md).

## Chat returns 502 or provider errors

- Check the key is correct and active in your OpenRouter/OpenAI account.
- Check billing/credit and quota: an empty balance or exhausted quota fails
  upstream. Velora is not unlimited.
- Check `OPENROUTER_MODEL` / `OPENAI_MODEL` is a valid model id you have access
  to. Defaults: `openrouter/auto` and `gpt-4.1-mini`.
- Try the other provider: if OpenRouter fails, a configured OpenAI key is the
  fallback, and vice versa is not automatic.

## Chat returns 429

You hit Velora's rate limit (or the provider's). Wait a short while and retry.
If it happens constantly on your own deployment, check for other users or bots
spending your quota, and set provider-side spending limits.

## Owner login fails

- Confirm `OWNER_DASHBOARD_TOKEN` and `OWNER_TOTP_SECRET` are set in the same
  environment you are testing (local vs. Render are separate).
- The TOTP code rotates every 30 seconds; enter the current code and make sure
  your phone's clock is set automatically — TOTP depends on accurate time.
- If you regenerated the secret with `npm run owner:setup`, re-enroll the
  authenticator app with the new secret/`otpauth://` URL and update the hosting
  environment, then redeploy.
- After several failed attempts you may be rate-limited (`429`); wait and retry.

## Owner page says login is not configured

`OWNER_DASHBOARD_TOKEN` or `OWNER_TOTP_SECRET` is missing. Add both privately
and restart/redeploy.

## Voice input does nothing

- Use Chrome or Edge; the Web Speech API is not supported in every browser.
- Allow microphone permission, and use HTTPS (or `localhost`) — browsers block
  mic access on insecure origins.
- Check no other app is holding the microphone.

## No spoken replies

- Speech synthesis depends on browser/OS voices; try another browser.
- Check the voice toggle is on and the device is not muted.
- Some browsers require a user interaction before audio can play; tap/send once.

## Render deploy fails or the site will not start

- Root Directory must be blank, Build Command `npm install`, Start Command
  `npm start`.
- Do not set `PORT` yourself; Render provides it.
- Read the Render build/start logs for the first real error.
- Free instances sleep when idle; a slow first load after a pause is expected.

## Environment variable changes have no effect

Restart locally, or redeploy/restart on Render. Env vars are read at server
start, not per request.

## Memory seems forgotten

Server JSON memory is lightweight and, on ephemeral hosting, may reset on
redeploy or restart. Local browser history is separate and can be cleared by
browser settings. The owner can clear server memory from `/owner`.

## Still stuck?

Open an issue with: what you did, what happened, the exact error/status code,
browser/device, and local vs. deployed — **with all keys and secrets removed**.
See [CONTRIBUTING.md](../CONTRIBUTING.md).

---

Made by Rishikesh
