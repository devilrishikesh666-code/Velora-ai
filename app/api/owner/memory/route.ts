import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { clearMemory } from "@/lib/memory";
import { verifySession } from "@/lib/ownerSession";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Clear all stored memory (facts + turns). Session cookie required. */
export async function DELETE(request: NextRequest) {
  if (!verifySession(request)) {
    return NextResponse.json({ error: "Not signed in as owner." }, { status: 401 });
  }
  await clearMemory();
  return NextResponse.json({ ok: true });
}
