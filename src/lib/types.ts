export const CONTENT_TYPES = ["social", "product", "email"] as const;
export type ContentType = (typeof CONTENT_TYPES)[number];

export const TONES = [
  "professional",
  "friendly",
  "playful",
  "bold",
  "luxury",
] as const;
export type Tone = (typeof TONES)[number];

export const LENGTHS = ["short", "medium", "long"] as const;
export type Length = (typeof LENGTHS)[number];

export interface GenerateInput {
  brief: string;
  contentType: ContentType;
  tone: Tone;
  length: Length;
}

export interface GenerateResponse {
  content: string;
}

export interface ErrorResponse {
  error: string;
}

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  social: "Social post",
  product: "Product description",
  email: "Email copy",
};

export const TONE_LABELS: Record<Tone, string> = {
  professional: "Professional",
  friendly: "Friendly",
  playful: "Playful",
  bold: "Bold",
  luxury: "Luxury",
};

export const LENGTH_LABELS: Record<Length, string> = {
  short: "Short",
  medium: "Medium",
  long: "Long",
};
