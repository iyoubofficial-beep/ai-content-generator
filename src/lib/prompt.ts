import {
  type ContentType,
  type GenerateInput,
  type Length,
  type Tone,
} from "./types";

const CONTENT_TYPE_BRIEFS: Record<ContentType, string> = {
  social:
    "a single scroll-stopping social media post with a strong hook, natural line breaks, and 2-4 relevant hashtags at the end",
  product:
    "a persuasive product description that leads with the core benefit, highlights key features, and ends with a subtle call to action",
  email:
    "a marketing email with a compelling subject line (prefixed 'Subject:'), a warm opening, the core message, and a clear call to action",
};

const TONE_GUIDANCE: Record<Tone, string> = {
  professional: "polished, credible, and clear — no slang",
  friendly: "warm, approachable, and conversational",
  playful: "fun, witty, and energetic with light humor",
  bold: "punchy, confident, and high-impact",
  luxury: "refined, aspirational, and elegant",
};

const LENGTH_GUIDANCE: Record<Length, string> = {
  short: "Keep it tight — roughly 1-2 sentences or under 40 words.",
  medium: "Aim for a focused paragraph — roughly 50-90 words.",
  long: "Write a fuller piece — roughly 120-200 words.",
};

/**
 * The system prompt that defines the assistant's role. Constant and pure.
 */
export const SYSTEM_PROMPT =
  "You are an expert marketing copywriter. You write original, high-converting copy that is ready to publish. Return only the copy itself with no preamble, no explanations, and no surrounding quotation marks.";

/**
 * Builds the user prompt sent to the LLM from validated inputs.
 * Pure, deterministic function — identical input always yields identical output.
 * This is the testable heart of the app: no network, no API key required.
 */
export function buildPrompt(input: GenerateInput): string {
  const { brief, contentType, tone, length } = input;

  const lines = [
    `Write ${CONTENT_TYPE_BRIEFS[contentType]}.`,
    `Tone: ${TONE_GUIDANCE[tone]}.`,
    LENGTH_GUIDANCE[length],
    "",
    "Brief:",
    brief,
  ];

  return lines.join("\n");
}

/**
 * Maps the requested length to a max_tokens ceiling for the model call.
 */
export function maxTokensForLength(length: Length): number {
  switch (length) {
    case "short":
      return 120;
    case "medium":
      return 300;
    case "long":
      return 600;
  }
}
