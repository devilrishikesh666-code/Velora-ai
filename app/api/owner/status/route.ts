import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getConfig } from "@/lib/config";
import { memoryStats } from "@/lib/memory";
import { verifySession } from "@/lib/ownerSession";
import type { OwnerStatus } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Owner status — session cookie required. No secrets are returned. */
export async function GET(request: NextRequest) {
  if (!verifySession(request)) {
    return NextResponse.json({ error: "Not signed in as owner." }, { status: 401 });
  }
  const config = getConfig();
  const stats = await memoryStats();
  const status: OwnerStatus = {
    provider: config.provider,
    model: config.model,
    apiKeyConfigured: config.apiKeyConfigured,
    ownerConfigured: config.ownerConfigured,
    factCount: stats.factCount,
    facts: stats.facts,
    turnCount: stats.turnCount,
    recentTurns: stats.recentTurns,
    uptimeSeconds: Math.round(process.uptime())
  };
  return NextResponse.json(status);
}
