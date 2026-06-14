import {
  CONTENT_TYPES,
  GenerateInput,
  LENGTHS,
  TONES,
  type ContentType,
  type Length,
  type Tone,
} from "./types";

export const MIN_BRIEF_LENGTH = 3;
export const MAX_BRIEF_LENGTH = 1000;

export type ValidationResult =
  | { ok: true; value: GenerateInput }
  | { ok: false; error: string };

function isOneOf<T extends string>(
  value: unknown,
  options: readonly T[]
): value is T {
  return typeof value === "string" && options.includes(value as T);
}

/**
 * Validates and normalizes a raw request body into a typed GenerateInput.
 * Pure function — no side effects, safe to unit test without any API key.
 */
export function validateInput(raw: unknown): ValidationResult {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, error: "Request body must be a JSON object." };
  }

  const body = raw as Record<string, unknown>;

  if (typeof body.brief !== "string") {
    return { ok: false, error: "A brief is required." };
  }

  const brief = body.brief.trim();

  if (brief.length < MIN_BRIEF_LENGTH) {
    return {
      ok: false,
      error: `Brief must be at least ${MIN_BRIEF_LENGTH} characters.`,
    };
  }

  if (brief.length > MAX_BRIEF_LENGTH) {
    return {
      ok: false,
      error: `Brief must be at most ${MAX_BRIEF_LENGTH} characters.`,
    };
  }

  if (!isOneOf<ContentType>(body.contentType, CONTENT_TYPES)) {
    return { ok: false, error: "Invalid content type." };
  }

  if (!isOneOf<Tone>(body.tone, TONES)) {
    return { ok: false, error: "Invalid tone." };
  }

  if (!isOneOf<Length>(body.length, LENGTHS)) {
    return { ok: false, error: "Invalid length." };
  }

  return {
    ok: true,
    value: {
      brief,
      contentType: body.contentType,
      tone: body.tone,
      length: body.length,
    },
  };
}
