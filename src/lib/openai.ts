import OpenAI from "openai";
import { type GenerateInput } from "./types";
import {
  SYSTEM_PROMPT,
  buildPrompt,
  maxTokensForLength,
} from "./prompt";

export const MODEL = "gpt-4o-mini";

export class MissingApiKeyError extends Error {
  constructor() {
    super("OPENAI_API_KEY is not configured on the server.");
    this.name = "MissingApiKeyError";
  }
}

/**
 * Calls OpenAI Chat Completions with a prompt built from validated inputs.
 * Reads the API key from the environment at call time so the module can be
 * imported (and pure helpers tested) without a key present.
 */
export async function generateContent(input: GenerateInput): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new MissingApiKeyError();
  }

  const client = new OpenAI({ apiKey });

  const completion = await client.chat.completions.create({
    model: MODEL,
    temperature: 0.8,
    max_tokens: maxTokensForLength(input.length),
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: buildPrompt(input) },
    ],
  });

  const content = completion.choices[0]?.message?.content?.trim();

  if (!content) {
    throw new Error("The model returned an empty response.");
  }

  return content;
}
