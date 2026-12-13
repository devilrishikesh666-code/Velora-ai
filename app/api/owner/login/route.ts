import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getConfig } from "@/lib/config";
import { createSessionCookie, verifyOwnerToken } from "@/lib/ownerSession";
import { clientIp, pruneRateLimits, rateLimit } from "@/lib/rateLimit";
import { verifyTotp } from "@/lib/totp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Two-step owner login: POST { token, totp }.
 * Step 1: OWNER_DASHBOARD_TOKEN (constant-time compare).
 * Step 2: 6-digit TOTP code from the owner's authenticator app.
 * Success sets an HMAC-signed, httpOnly session cookie — never the raw token.
 */
export async function POST(request: NextRequest) {
  pruneRateLimits();
  const limit = rateLimit(`owner-login:${clientIp(request)}`, 5, 15 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait 15 minutes." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) }
      }
    );
  }

  const config = getConfig();
  if (!config.ownerConfigured || !config.ownerTotpSecret) {
    return NextResponse.json(
      { error: "Owner access is not configured on this server." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid login request." }, { status: 400 });
  }
  const token = (body as { token?: unknown })?.token;
  const totp = (body as { totp?: unknown })?.totp;
  if (typeof token !== "string" || typeof totp !== "string") {
    return NextResponse.json(
      { error: "Enter your owner token and 6-digit code." },
      { status: 400 }
    );
  }

  if (!verifyOwnerToken(token)) {
    return NextResponse.json({ error: "Wrong owner token." }, { status: 401 });
  }
  if (!verifyTotp(config.ownerTotpSecret, totp)) {
    return NextResponse.json(
      { error: "Wrong or expired code. Check your authenticator app." },
      { status: 401 }
    );
  }

  const cookie = createSessionCookie();
  if (!cookie) {
    return NextResponse.json(
      { error: "Owner access is not configured on this server." },
      { status: 503 }
    );
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
