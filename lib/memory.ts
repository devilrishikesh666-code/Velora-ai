import { promises as fs } from "fs";
import path from "path";
import type { MemoryFact, MemoryTurn } from "./types";

/**
 * Server-side JSON memory at data/memory.json.
 *
 * IMPORTANT: only import this from server code (API routes). It uses the
 * filesystem, so importing it into a client component will break the build.
 *
 * Note for hosted deploys: on hosts with an ephemeral filesystem (e.g.
 * Render free tier) this file resets on redeploy/restart. That is fine
 * for a personal assistant; swap in a database if you need durability.
 */

export interface MemoryData {
  facts: MemoryFact[];
  turns: MemoryTurn[];
}

export interface MemoryStats {
  factCount: number;
  facts: MemoryFact[];
  turnCount: number;
  recentTurns: MemoryTurn[];
}

const MEMORY_FILE = path.join(process.cwd(), "data", "memory.json");
const MAX_TURNS = 20;
const MAX_FACTS = 50;

export function emptyMemory(): MemoryData {
  return { facts: [], turns: [] };
}

function isFact(value: unknown): value is MemoryFact {
  if (typeof value !== "object" || value === null) return false;
  const fact = value as Partial<MemoryFact>;
  return (
    typeof fact.key === "string" &&
    typeof fact.value === "string" &&
    typeof fact.updatedAt === "number"
  );
}

function isTurn(value: unknown): value is MemoryTurn {
  if (typeof value !== "object" || value === null) return false;
  const turn = value as Partial<MemoryTurn>;
  return (
    (turn.role === "user" || turn.role === "assistant") &&
    typeof turn.content === "string" &&
    typeof turn.at === "number"
  );
}

/** Load memory from disk. Missing or corrupt files start empty — never crash chat. */
export async function loadMemory(): Promise<MemoryData> {
  try {
    const raw = await fs.readFile(MEMORY_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<MemoryData>;
    return {
      facts: Array.isArray(parsed.facts)
        ? parsed.facts.filter(isFact).slice(-MAX_FACTS)
        : [],
      turns: Array.isArray(parsed.turns)
        ? parsed.turns.filter(isTurn).slice(-MAX_TURNS)
        : []
    };
  } catch {
    return emptyMemory();
  }
}

async function saveMemory(memory: MemoryData): Promise<void> {
  try {
    await fs.mkdir(path.dirname(MEMORY_FILE), { recursive: true });
    await fs.writeFile(MEMORY_FILE, JSON.stringify(memory, null, 2), "utf8");
  } catch (error) {
    console.error(
      "Memory save failed:",
      error instanceof Error ? error.message : "unknown error"
    );
  }
}

export async function clearMemory(): Promise<void> {
  await saveMemory(emptyMemory());
}

function clean(value: string): string {
  // Collapse whitespace but preserve the user's original casing.
  return value.replace(/[\0\r\n]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
}

/**
 * Extract simple, deterministic facts from a user message.
 * Plain patterns only — no LLM extraction — so nothing surprising is stored.
 * Values keep the casing the user typed.
 */
export function extractFacts(text: string): MemoryFact[] {
  const now = Date.now();
  const facts: MemoryFact[] = [];
  const add = (key: string, rawValue: string | undefined) => {
    if (!rawValue) return;
    const value = clean(rawValue);
    if (value) facts.push({ key, value, updatedAt: now });
  };

  add("name", text.match(/\bmy name is\s+([A-Za-z][\w' .-]{1,40})/i)?.[1]);
  add("likes", text.match(/\bi (?:like|love|enjoy|adore)\s+([^.,;!?]{1,60})/i)?.[1]);
  add("identity", text.match(/\bi am (?:a|an)\s+([^.,;!?]{1,60})/i)?.[1]);

  const favourite = text.match(
    /\bmy (?:favourite|favorite)\s+(\w+)\s+is\s+([^.,;!?]{1,60})/i
  );
  if (favourite) add(`favorite_${favourite[1].toLowerCase()}`, favourite[2]);

  add("location", text.match(/\bi live in\s+([^.,;!?]{1,60})/i)?.[1]);

  return facts;
}

/**
 * Record one user/assistant exchange: extract facts from the user message,
 * append both turns, keep only the last 20 turns, and persist.
 */
export async function recordTurn(user: string, assistant: string): Promise<void> {
  const memory = await loadMemory();
  const now = Date.now();

  for (const fact of extractFacts(user)) {
    const existing = memory.facts.findIndex((f) => f.key === fact.key);
    if (existing >= 0) memory.facts[existing] = fact;
    else memory.facts.push(fact);
  }
  memory.facts = memory.facts.slice(-MAX_FACTS);

  memory.turns.push(
    { role: "user", content: user.slice(0, 2000), at: now },
    { role: "assistant", content: assistant.slice(0, 2000), at: now }
  );
  memory.turns = memory.turns.slice(-MAX_TURNS);

  await saveMemory(memory);
}

export async function memoryStats(): Promise<MemoryStats> {
  const memory = await loadMemory();
  return {
    factCount: memory.facts.length,
    facts: memory.facts,
    turnCount: memory.turns.length,
    recentTurns: memory.turns.slice(-10)
  };
}
