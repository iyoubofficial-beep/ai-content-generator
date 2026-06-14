import { NextResponse } from "next/server";
import { validateInput } from "@/lib/validate";
import { MissingApiKeyError, generateContent } from "@/lib/openai";
import type { ErrorResponse, GenerateResponse } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(
  request: Request
): Promise<NextResponse<GenerateResponse | ErrorResponse>> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON in request body." },
      { status: 400 }
    );
  }

  const validation = validateInput(raw);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const content = await generateContent(validation.value);
    return NextResponse.json({ content });
  } catch (error) {
    if (error instanceof MissingApiKeyError) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const message =
      error instanceof Error ? error.message : "Failed to generate content.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
