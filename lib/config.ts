/**
 * Single place that reads process.env. Everything else asks getConfig().
 * Server-side only: never import this from a client component, or keys
 * could leak into the browser bundle.
 */

export type ProviderId = "openrouter" | "openai" | "none";

export interface VeloraConfig {
  openrouterKey: string | null;
  openrouterModel: string;
  openaiKey: string | null;
  openaiModel: string;
  ownerToken: string | null;
  ownerTotpSecret: string | null;
  /** Active provider: OpenRouter first, then OpenAI, else "none". */
  provider: ProviderId;
  /** Model for the active provider ("" when no provider is configured). */
  model: string;
  apiKeyConfigured: boolean;
  ownerConfigured: boolean;
}

function clean(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function getConfig(): VeloraConfig {
  const openrouterKey = clean(process.env.OPENROUTER_API_KEY);
  const openaiKey = clean(process.env.OPENAI_API_KEY);
  const openrouterModel = clean(process.env.OPENROUTER_MODEL) ?? "openrouter/auto";
  const openaiModel = clean(process.env.OPENAI_MODEL) ?? "gpt-4.1-mini";
  const ownerToken = clean(process.env.OWNER_DASHBOARD_TOKEN);
  const ownerTotpSecret = clean(process.env.OWNER_TOTP_SECRET);

  const provider: ProviderId = openrouterKey
    ? "openrouter"
    : openaiKey
      ? "openai"
      : "none";
  const model =
    provider === "openrouter"
      ? openrouterModel
      : provider === "openai"
        ? openaiModel
        : "";

  return {
    openrouterKey,
    openrouterModel,
    openaiKey,
    openaiModel,
    ownerToken,
    ownerTotpSecret,
    provider,
    model,
    apiKeyConfigured: provider !== "none",
    ownerConfigured: Boolean(ownerToken && ownerTotpSecret)
  };
}
