import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getConfig } from "@/lib/config";
import { loadMemory, recordTurn } from "@/lib/memory";
import { systemPrompt } from "@/lib/prompts";
import { chatCompletion, ProviderError } from "@/lib/provider";
import { clientIp, pruneRateLimits, rateLimit } from "@/lib/rateLimit";
import { validateChatBody, ValidationError } from "@/lib/validation";
import type { ValidatedChat } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/chat { messages: [{role, content}], mode? }
 * -> { reply, provider, model } or { error } with a proper status.
 */
export async function POST(request: NextRequest) {
  pruneRateLimits();
  const limit = rateLimit(`chat:${clientIp(request)}`, 20, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a moment and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) }
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a message to begin." }, { status: 400 });
  }

  let validated: ValidatedChat;
  try {
    validated = validateChatBody(body);
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    return NextResponse.json({ error: "Send a message to begin." }, { status: 400 });
  }

  if (!getConfig().apiKeyConfigured) {
    return NextResponse.json(
      {
        error:
          "AI chat is not configured yet. Add an OPENROUTER_API_KEY or OPENAI_API_KEY to the server environment."
      },
      { status: 503 }
    );
  }

  const memory = await loadMemory();
  const messages = [
    { role: "system", content: systemPrompt(validated.mode, memory.facts) },
    ...validated.messages
  ];

  try {
    const result = await chatCompletion(messages);
    const lastUser = [...validated.messages]
      .reverse()
      .find((message) => message.role === "user");
    if (lastUser) {
      await recordTurn(lastUser.content, result.reply);
    }
    return NextResponse.json({
      reply: result.reply,
      provider: result.provider,
      model: result.model
    });
  } catch (error) {
    if (error instanceof ProviderError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Chat API error");
    return NextResponse.json(
      { error: "The AI service is temporarily unavailable. Please try again." },
      { status: 500 }
    );
  }
}
