import { getConfig } from "./config";

/**
 * LLM calls over plain fetch — no SDK dependency.
 * OpenRouter is preferred when its key is set, OpenAI is the fallback.
 * Server-side only: keys must never reach the browser.
 */

export interface ProviderMessage {
  role: string;
  content: string;
}

export interface ChatCompletionResult {
  reply: string;
  provider: string;
  model: string;
}

/** Typed provider failure. `status` maps straight onto an HTTP response. */
export class ProviderError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ProviderError";
    this.status = status;
  }
}

const ENDPOINTS = {
  openrouter: "https://openrouter.ai/api/v1/chat/completions",
  openai: "https://api.openai.com/v1/chat/completions"
} as const;

export async function chatCompletion(
  messages: ProviderMessage[]
): Promise<ChatCompletionResult> {
  const config = getConfig();

  if (config.provider === "none") {
    throw new ProviderError(
      "AI chat is not configured yet. Add an OPENROUTER_API_KEY or OPENAI_API_KEY to the server environment.",
      503
    );
  }

  const apiKey =
    config.provider === "openrouter" ? config.openrouterKey : config.openaiKey;
  if (!apiKey) {
    throw new ProviderError(
      "AI chat is not configured yet. Add an OPENROUTER_API_KEY or OPENAI_API_KEY to the server environment.",
      503
    );
  }

  let response: Response;
  try {
    response = await fetch(ENDPOINTS[config.provider], {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        ...(config.provider === "openrouter"
          ? { "X-Title": "Velora" }
          : {})
      },
      body: JSON.stringify({
        model: config.model,
        messages,
        temperature: 0.7,
        max_tokens: 900
      })
    });
  } catch {
    // Network failure — never surface raw errors (they can embed request data).
    throw new ProviderError(
      "The AI service could not be reached. Please try again.",
      502
    );
  }

  if (!response.ok) {
    // Drain the body without reading it into logs or responses: upstream
    // error payloads are not safe to echo back to the client.
    await response.text().catch(() => "");
    const status = response.status === 429 ? 429 : 502;
    throw new ProviderError(
      response.status === 429
        ? "The AI service is busy right now. Please wait a moment and try again."
        : "The AI service is temporarily unavailable. Please try again.",
      status
    );
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ProviderError(
      "The AI service returned an unreadable reply. Please try again.",
      502
    );
  }

  const reply = (
    data as {
      choices?: Array<{ message?: { content?: unknown } }>;
    }
  )?.choices?.[0]?.message?.content;

  if (typeof reply !== "string" || !reply.trim()) {
    throw new ProviderError(
      "The AI service returned an empty reply. Please try again.",
      502
    );
  }

  return { reply: reply.trim(), provider: config.provider, model: config.model };
}
