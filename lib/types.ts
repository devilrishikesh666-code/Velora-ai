export type Role = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: number;
}

export type ModeId = "companion" | "coder" | "writer" | "mentor";

export interface Mode {
  id: ModeId;
  name: string;
  tagline: string;
  description: string;
}

export interface MemoryFact {
  key: string;
  value: string;
  updatedAt: number;
}

export interface MemoryTurn {
  role: "user" | "assistant";
  content: string;
  at: number;
}

export interface OwnerStatus {
  provider: string;
  model: string;
  apiKeyConfigured: boolean;
  ownerConfigured: boolean;
  factCount: number;
  facts: MemoryFact[];
  turnCount: number;
  recentTurns: MemoryTurn[];
  uptimeSeconds: number;
}
