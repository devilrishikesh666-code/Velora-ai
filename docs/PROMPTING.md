# Talking to Velora: Prompting Guide

Velora answers through the model your operator configured (OpenRouter first,
OpenAI fallback). Good prompts get good answers in every mode. Remember: each
message uses provider quota and may cost money — clear prompts are also
cheaper prompts.

## The four modes

| Mode | Best for | Tone |
| --- | --- | --- |
| `companion` | Everyday conversation, brainstorming, planning your day | Warm, friendly, curious |
| `coder` | Code, debugging, explanations of technical topics | Precise, example-driven |
| `writer` | Stories, scripts, captions, rewriting, ideas | Creative, vivid, structured |
| `mentor` | Learning, career/study guidance, step-by-step plans | Patient, encouraging, practical |

Switch modes when the job changes. Asking `coder` for a poem or `writer` for a
stack trace still works, but the matched mode gives a better-shaped answer.

## Prompt formula

A reliable prompt has four parts:

1. **Goal** — what you want.
2. **Context** — what Velora needs to know.
3. **Constraints** — length, format, language, level.
4. **Example** (optional) — show the style you want.

Example:

> Goal: write a 30-second YouTube Shorts script. Context: a skeleton finds a
> golden ticket on a night bus. Constraints: Hindi dialogue, 6 short scenes,
> end with a cliffhanger and a like/comment hook.

## Example prompts by mode

### Companion

- "Plan a relaxed Sunday for me: one outing, one home activity, and a simple dinner."
- "I feel stuck on my project. Ask me three questions to help me decide the next step."
- "Remember that I prefer short answers in the morning." *(Velora's memory may
  store useful facts like this; the owner can clear memory from `/owner`.)*

### Coder

- "Explain async/await in JavaScript with one small example and one common mistake."
- "Here is my error and the code that caused it. Find the bug and show the fix."
- "Write a TypeScript function that groups an array by a key, with types and a test."

### Writer

- "Write a 60-second Hindi story opening: a lion cub learns he is the true heir. End on a hook."
- "Rewrite this caption to be shorter and more emotional, keeping the same meaning."
- "Give me five original title ideas for a video about a haunted bus, then pick your favourite and say why."

### Mentor

- "Teach me percentages from zero. One idea at a time, with a question after each."
- "Make a 14-day plan to learn basic video editing on my phone, 30 minutes a day."
- "I want to deploy my first website. Walk me through it one step at a time and wait for me."

## Voice tips

- Tap the microphone, speak one clear sentence or two, then send. Short
  sentences transcribe better than long paragraphs.
- Voice input needs a browser with Web Speech API support (Chrome/Edge work
  best) and microphone permission over HTTPS or localhost.
- Spoken replies can be toggled; if Velora reads code aloud badly, switch to
  text for coder mode.

## Getting better answers

- **Be specific about format:** "a table", "5 bullet points", "under 100 words".
- **Give the audience:** "for beginners", "for a USA YouTube audience".
- **Iterate:** "Shorter." / "More emotional." / "Now in Hindi." Follow-ups use
  the conversation history.
- **Paste the exact error** when debugging, with secrets removed.
- **Never paste secrets** — API keys, tokens, passwords — into chat.

## Limits, honestly

- Velora is only as capable as the configured model, and answers can be wrong.
  Verify important facts, code, and advice.
- Memory is lightweight fact extraction, not perfect recall.
- Usage is bounded by the operator's provider quota and rate limits. Velora is
  not unlimited.

---

Made by Rishikesh
