import type { Mode } from "./types";

export const SITE = {
  name: "Velora",
  tagline: "A cinematic AI assistant",
  credit: "Made by Rishikesh"
};

export const MODES: Mode[] = [
  {
    id: "companion",
    name: "Companion",
    tagline: "Warm conversation, everyday help",
    description:
      "A friendly everyday assistant for questions, ideas, planning and casual chat."
  },
  {
    id: "coder",
    name: "Coder",
    tagline: "Code, debug and ship",
    description:
      "A focused programming partner for writing code, fixing bugs and explaining concepts clearly."
  },
  {
    id: "writer",
    name: "Writer",
    tagline: "Stories, scripts and polish",
    description:
      "A creative writing partner for stories, scripts, captions, prompts and editing."
  },
  {
    id: "mentor",
    name: "Mentor",
    tagline: "Learn anything, step by step",
    description:
      "A patient teacher who breaks hard topics into simple steps with examples and practice."
  }
];

export const SUGGESTIONS: string[] = [
  "Introduce yourself in two lines",
  "Write a short Hindi story hook for a YouTube Short",
  "Explain how APIs work, simply",
  "Help me debug a JavaScript error step by step",
  "Give me five video ideas I can make this week",
  "Teach me something interesting in one minute"
];

export const LIMITS = {
  maxMessageChars: 2000,
  maxMessages: 12
};
