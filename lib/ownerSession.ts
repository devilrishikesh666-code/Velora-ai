import { createHmac, timingSafeEqual } from "crypto";
import { getConfig } from "./config";

/**
 * Owner session: an HMAC-SHA256 signed cookie named "velora_owner".
 * The signing key is OWNER_DASHBOARD_TOKEN; the raw token itself is
 * never stored in the cookie. Sessions last 12 hours.
 * Server-side only.
 */

export const OWNER_COOKIE = "velora_owner";
export const SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

export interface SessionCookie {
  name: string;
  value: string;
  options: {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "strict";
    path: string;
    maxAge: number;
  };
}

function cookieOptions(maxAge: number): SessionCookie["options"] {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge
  };
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

/** Constant-time string comparison (lengths are checked first). */
export function safeEqual(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) return false;
  return timingSafeEqual(bufferA, bufferB);
}

/** Constant-time check of a supplied token against OWNER_DASHBOARD_TOKEN. */
export function verifyOwnerToken(token: string | undefined | null): boolean {
  const configured = getConfig().ownerToken;
  if (!configured || !token) return false;
  return safeEqual(token, configured);
}

/**
 * Create a signed session cookie, or null when the owner token is not
 * configured. Pass the result to response.cookies.set(name, value, options).
 */
export function createSessionCookie(): SessionCookie | null {
  const key = getConfig().ownerToken;
  if (!key) return null;
  const payload = base64url(
    JSON.stringify({ exp: Date.now() + SESSION_TTL_SECONDS * 1000 })
  );
  const signature = base64url(createHmac("sha256", key).update(payload).digest());
  return {
    name: OWNER_COOKIE,
    value: `${payload}.${signature}`,
    options: cookieOptions(SESSION_TTL_SECONDS)
  };
}

/** Cookie that immediately expires the owner session (logout). */
export function clearSessionCookie(): SessionCookie {
  return { name: OWNER_COOKIE, value: "", options: cookieOptions(0) };
}

interface CookieReader {
  cookies?: { get?: (name: string) => { value: string } | undefined };
  headers?: { get?: (name: string) => string | null };
}

function sessionValueFrom(req: CookieReader | string | null | undefined): string | null {
  if (!req) return null;
  if (typeof req === "string") return req;
  const fromJar = req.cookies?.get?.(OWNER_COOKIE)?.value;
  if (fromJar) return fromJar;
  const header = req.headers?.get?.("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === OWNER_COOKIE) return decodeURIComponent(rest.join("="));
  }
  return null;
}

/**
 * Verify the owner session on a request (NextRequest, plain Request,
 * or a raw cookie value): valid HMAC signature and not expired.
 */
export function verifySession(
  req: CookieReader | string | null | undefined
): boolean {
  const key = getConfig().ownerToken;
  const value = sessionValueFrom(req);
  if (!key || !value) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;
  const expected = base64url(createHmac("sha256", key).update(payload).digest());
  if (!safeEqual(signature, expected)) return false;
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { exp?: number };
    return typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}
