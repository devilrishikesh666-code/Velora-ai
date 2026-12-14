# Deploying Velora on Render

Velora deploys as a standard Next.js Web Service on [Render](https://render.com/).
Chat will only answer after you add your own provider key privately in Render —
usage then bills to your OpenRouter/OpenAI account. Velora is not unlimited.

## 1. Push the code to GitHub

Make sure no real secrets are in the repository. `.env.local` must not be
committed. Only code and docs go to GitHub.

## 2. Create the Render Web Service

1. Sign in to Render and choose **New → Web Service**.
2. Connect your GitHub repository.
3. Set these fields exactly:

   | Field | Value |
   | --- | --- |
   | Root Directory | *(blank)* |
   | Build Command | `npm install && npm run build` |
   | Start Command | `npm start` |
   | Instance Type | Free (or any paid tier) |

4. Do **not** add a `PORT` environment variable. Render provides it, and
   setting your own can break the deployment.

## 3. Add environment variables, one by one

In the service's **Environment** settings, add each variable privately:

1. `OPENROUTER_API_KEY` — your OpenRouter key (primary provider).
2. `OPENROUTER_MODEL` — `openrouter/auto` (or another model id you have chosen).
3. `OPENAI_API_KEY` — your OpenAI key (fallback; optional if OpenRouter is set).
4. `OPENAI_MODEL` — `gpt-4.1-mini` (or another model id you have chosen).
5. `OWNER_DASHBOARD_TOKEN` — a long random value, like a password.
6. `OWNER_TOTP_SECRET` — the secret printed by `npm run owner:setup`
   (see [SETUP.md](SETUP.md); on a phone, run it in GitHub Codespaces).

At least one provider key is required for chat. Without one, `/api/chat`
returns `503`. Both owner values are required for `/owner`.

Never paste these values into GitHub, issues, screenshots, or chat messages.

## 4. Deploy

Choose **Create Web Service** (or **Manual Deploy → Deploy latest commit** for
an existing service) and wait for the build and start to finish. The Free
instance may sleep when idle, so the first request after a pause can be slow —
that is a Render Free behavior, not a Velora bug.

## 5. Verify

Replace the host with your live Render URL:

```bash
curl https://your-velora.onrender.com/api/health
```

A healthy response is JSON reporting the service is up (see [API.md](API.md)).
Then:

1. Open the landing page.
2. Open `/chat` and send a short message. A real reply means your provider key
   and billing/quota are working. A `503` means no provider key is configured.
3. Open `/owner`, sign in with the owner token plus the current TOTP code from
   your authenticator app, and confirm the dashboard loads.

## 6. Updating

Push to the connected branch and Render redeploys, or trigger a manual deploy.
Changing an environment variable also requires a redeploy/restart to take
effect.

## Notes and limits

- **Costs:** every chat message uses your provider quota and may cost money.
  Watch usage in your OpenRouter/OpenAI dashboard and set provider-side limits.
- **Memory:** server JSON memory lives with the running instance. On ephemeral
  hosting it may reset on redeploy or restart; treat it as lightweight memory,
  not a database.
- **Voice:** speech input depends on the visitor's browser (Web Speech API);
  it is not a server feature and needs microphone permission over HTTPS.

Problems? See [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

---

Made by Rishikesh
