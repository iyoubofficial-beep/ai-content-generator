"use client";

import { useState } from "react";
import {
  CONTENT_TYPES,
  CONTENT_TYPE_LABELS,
  LENGTHS,
  LENGTH_LABELS,
  TONES,
  TONE_LABELS,
  type ContentType,
  type GenerateResponse,
  type Length,
  type Tone,
} from "@/lib/types";
import { MAX_BRIEF_LENGTH } from "@/lib/validate";
import { OptionGroup } from "./OptionGroup";
import { ResultCard } from "./ResultCard";

const EXAMPLE_BRIEF =
  "Launch post for a refillable cold-brew coffee kit that ships monthly. Audience: busy creatives who care about waste.";

export function Generator() {
  const [brief, setBrief] = useState("");
  const [contentType, setContentType] = useState<ContentType>("social");
  const [tone, setTone] = useState<Tone>("friendly");
  const [length, setLength] = useState<Length>("medium");

  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = brief.trim().length >= 3 && !loading;

  async function generate() {
    if (brief.trim().length < 3) {
      setError("Add a few words to your brief first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief, contentType, tone, length }),
      });

      const data = (await res.json()) as GenerateResponse & { error?: string };

      if (!res.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      setContent(data.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
      {/* Controls */}
      <section className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-7">
        <div className="space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="brief"
                className="text-xs font-medium uppercase tracking-widest text-slate-400"
              >
                Your brief
              </label>
              <button
                type="button"
                onClick={() => setBrief(EXAMPLE_BRIEF)}
                className="text-xs font-medium text-accent-glow transition hover:text-white"
              >
                Try an example
              </button>
            </div>
            <textarea
              id="brief"
              value={brief}
              onChange={(e) => setBrief(e.target.value.slice(0, MAX_BRIEF_LENGTH))}
              placeholder="Describe what you're promoting, the audience, and any key details…"
              rows={5}
              className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-[15px] text-slate-100 placeholder:text-slate-500 transition focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
            <p className="text-right text-xs text-slate-500">
              {brief.length}/{MAX_BRIEF_LENGTH}
            </p>
          </div>

          <OptionGroup
            label="Content type"
            value={contentType}
            onChange={setContentType}
            disabled={loading}
            options={CONTENT_TYPES.map((v) => ({
              value: v,
              label: CONTENT_TYPE_LABELS[v],
            }))}
          />

          <OptionGroup
            label="Tone"
            value={tone}
            onChange={setTone}
            disabled={loading}
            options={TONES.map((v) => ({ value: v, label: TONE_LABELS[v] }))}
          />

          <OptionGroup
            label="Length"
            value={length}
            onChange={setLength}
            disabled={loading}
            options={LENGTHS.map((v) => ({ value: v, label: LENGTH_LABELS[v] }))}
          />

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={generate}
            disabled={!canSubmit}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-accent to-accent-glow px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition hover:shadow-accent/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="relative z-10">
              {loading ? "Writing…" : "Generate copy"}
            </span>
            {loading && (
              <span className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            )}
          </button>
        </div>
      </section>

      {/* Output */}
      <section className="lg:sticky lg:top-8 lg:self-start">
        {content ? (
          <ResultCard
            content={content}
            loading={loading}
            onRegenerate={generate}
          />
        ) : (
          <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
            <div className="mb-3 text-3xl">✶</div>
            <p className="max-w-xs text-sm text-slate-400">
              Your generated copy appears here. Fill in a brief, pick a tone and
              format, then hit{" "}
              <span className="text-slate-200">Generate</span>.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
