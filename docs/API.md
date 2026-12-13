# Velora API Reference

All endpoints are same-origin JSON APIs served by the Next.js app. Provider
keys never leave the server. Requests may be rate-limited (`429`); wait and
retry. Error responses use a JSON body with an `error` message.

Base URL examples use `http://localhost:3000`; replace with your deployed URL.

## POST /api/chat

Send a message to Velora. The server tries OpenRouter first
(`OPENROUTER_API_KEY`, `OPENROUTER_MODEL` default `openrouter/auto`) and falls
back to OpenAI (`OPENAI_API_KEY`, `OPENAI_MODEL` default `gpt-4.1-mini`).

### Request

```http
POST /api/chat
Content-Type: application/json
```

```json
{
  "message": "Explain recursion with a simple example.",
  "mode": "coder",
  "history": [
    { "role": "user", "content": "Hi Velora" },
    { "role": "assistant", "content": "Hello. How can I help?" }
  ]
}
```

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `message` | string | Yes | The user's message |
| `mode` | string | No | One of `companion`, `coder`, `writer`, `mentor` |
| `history` | array | No | Prior turns as `{ role, content }`; keep it bounded |

### Response — 200

```json
{
  "reply": "Recursion is when a function calls itself...",
  "mode": "coder",
  "provider": "openrouter",
  "model": "openrouter/auto"
}
```

`provider`/`model` identify what actually answered and may reflect the OpenAI
fallback when OpenRouter is unavailable.

### Errors

| Status | Meaning |
| --- | --- |
| `400` | Invalid body (for example, missing `message` or unknown `mode`) |
| `429` | Rate limit exceeded; retry later |
| `502` | Provider error (upstream failure or rejected request) |
| `503` | No provider key configured on the server; chat is unavailable until the operator adds `OPENROUTER_API_KEY` or `OPENAI_API_KEY` |

```json
{ "error": "Chat is not configured on this server." }
```

> Every successful call uses the operator's provider quota and may cost money.
> There is no unlimited mode.

## GET /api/health

Liveness/configuration check. Safe to call after deployment; reveals no secrets.

```bash
curl http://localhost:3000/api/health
```

### Response — 200

```json
{
  "ok": true,
  "service": "velora",
  "chatConfigured": true,
  "providers": { "openrouter": true, "openai": false }
}
```

`chatConfigured` is `false` when neither provider key is set, in which case
`/api/chat` returns `503`.

## POST /api/owner/login

Two-step owner login: owner token plus current TOTP code. On success the
server sets a signed, HTTP-only session cookie.

### Request

```json
{
  "token": "the-owner-dashboard-token",
  "code": "123456"
}
```

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `token` | string | Yes | Must match `OWNER_DASHBOARD_TOKEN` |
| `code` | string | Yes | Current 6-digit TOTP code for `OWNER_TOTP_SECRET` |

### Response — 200

```json
{ "ok": true }
```

Plus a `Set-Cookie` session header. Send the cookie on subsequent owner calls.

### Errors

| Status | Meaning |
| --- | --- |
| `400` | Missing token or code |
| `401` | Token or TOTP code incorrect |
| `429` | Too many attempts; wait before retrying |
| `503` | Owner login not configured (`OWNER_DASHBOARD_TOKEN` / `OWNER_TOTP_SECRET` missing) |

## GET /api/owner/logout

Clears the owner session cookie.

### Response — 200

```json
{ "ok": true }
```

## GET /api/owner/status

Requires a valid owner session cookie.

### Response — 200

```json
{
  "ok": true,
  "authenticated": true,
  "chatConfigured": true,
  "providers": { "openrouter": true, "openai": false },
  "memory": { "facts": 12 }
}
```

Field details may grow over time; no secret values are ever returned.

### Errors

| Status | Meaning |
| --- | --- |
| `401` | No valid owner session |

## DELETE /api/owner/memory

Requires a valid owner session cookie. Clears the server JSON memory
(extracted facts). Local browser history is separate and is not affected.

### Response — 200

```json
{ "ok": true, "cleared": true }
```

### Errors

| Status | Meaning |
| --- | --- |
| `401` | No valid owner session |

---

Made by Rishikesh
