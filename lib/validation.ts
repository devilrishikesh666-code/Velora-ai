import { LIMITS, MODES } from "./constants";
import type { ModeId } from "./types";

/** Validation failure carrying an HTTP status for the API layer. */
export class ValidationError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "ValidationError";
    this.status = status;
  }
}

export interface ValidatedChat {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  mode: ModeId;
}

const MODE_IDS = new Set<string>(MODES.map((mode) => mode.id));

/**
 * Validate an untrusted chat request body.
 * - messages: array, last 12 kept, each capped at 2000 chars
 * - only "user"/"assistant" roles are accepted from the client
 *   (the system prompt is added server-side and cannot be injected)
 * - null bytes are stripped
 * - mode must be a known ModeId; missing mode defaults to "companion"
 * Throws ValidationError ({ status: 400, message }) on bad input.
 */
export function validateChatBody(body: unknown): ValidatedChat {
  if (typeof body !== "object" || body === null) {
    throw new ValidationError("Send a message to begin.");
  }

  const raw = body as { messages?: unknown; mode?: unknown };

  let mode: ModeId = "companion";
  if (raw.mode !== undefined) {
    if (typeof raw.mode !== "string" || !MODE_IDS.has(raw.mode)) {
      throw new ValidationError("Unknown mode. Pick companion, coder, writer or mentor.");
    }
    mode = raw.mode as ModeId;
  }

  if (!Array.isArray(raw.messages)) {
    throw new ValidationError("Send a message to begin.");
  }

  const messages = raw.messages
    .filter(
      (message): message is { role: "user" | "assistant"; content: string } =>
        typeof message === "object" &&
        message !== null &&
        ((message as { role?: unknown }).role === "user" ||
          (message as { role?: unknown }).role === "assistant") &&
        typeof (message as { content?: unknown }).content === "string"
    )
    .slice(-LIMITS.maxMessages)
    .map((message) => ({
      role: message.role,
      content: message.content
        .replace(/\0/g, "")
        .trim()
        .slice(0, LIMITS.maxMessageChars)
    }))
    .filter((message) => message.content.length > 0);

  if (messages.length === 0) {
    throw new ValidationError("Send a message to begin.");
  }
  if (!messages.some((message) => message.role === "user")) {
    throw new ValidationError("Send a message to begin.");
  }

  return { messages, mode };
}
