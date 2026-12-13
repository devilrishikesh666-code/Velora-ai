import { NextResponse } from "next/server";
import { getConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public health check. Never returns secret values. */
export async function GET() {
  const config = getConfig();
  return NextResponse.json({
    ok: true,
    provider: config.provider,
    model: config.model,
    apiKeyConfigured: config.apiKeyConfigured,
    uptimeSeconds: Math.round(process.uptime())
  });
}
