import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/ownerSession";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Log out: clear the owner session cookie. */
export async function GET() {
  const cookie = clearSessionCookie();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
