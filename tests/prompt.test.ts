import { describe, expect, it } from "vitest";
import {
  SYSTEM_PROMPT,
  buildPrompt,
  maxTokensForLength,
} from "../src/lib/prompt";
import type { GenerateInput } from "../src/lib/types";

const base: GenerateInput = {
  brief: "Promote a new noise-cancelling travel pillow",
  contentType: "social",
  tone: "friendly",
  length: "medium",
};

describe("buildPrompt", () => {
  it("includes the brief verbatim", () => {
    const prompt = buildPrompt(base);
    expect(prompt).toContain("Promote a new noise-cancelling travel pillow");
  });

  it("reflects the content type in the instruction", () => {
    const social = buildPrompt({ ...base, contentType: "social" });
    const email = buildPrompt({ ...base, contentType: "email" });
    expect(social).toMatch(/social media post/i);
    expect(email).toMatch(/email/i);
    expect(social).not.toEqual(email);
  });

  it("reflects the tone in the instruction", () => {
    const playful = buildPrompt({ ...base, tone: "playful" });
    const luxury = buildPrompt({ ...base, tone: "luxury" });
    expect(playful).toMatch(/witty|humor|fun/i);
    expect(luxury).toMatch(/refined|elegant|aspirational/i);
  });

  it("is deterministic for identical input", () => {
    expect(buildPrompt(base)).toEqual(buildPrompt({ ...base }));
  });

  it("exposes a stable, non-empty system prompt", () => {
    expect(SYSTEM_PROMPT.length).toBeGreaterThan(0);
    expect(SYSTEM_PROMPT).toMatch(/copywriter/i);
  });
});

describe("maxTokensForLength", () => {
  it("scales tokens with requested length", () => {
    expect(maxTokensForLength("short")).toBeLessThan(
      maxTokensForLength("medium")
    );
    expect(maxTokensForLength("medium")).toBeLessThan(
      maxTokensForLength("long")
    );
  });
});
