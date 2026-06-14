"use client";

import { useEffect, useState } from "react";

interface ResultCardProps {
  content: string;
  loading: boolean;
  onRegenerate: () => void;
}

export function ResultCard({
  content,
  loading,
  onRegenerate,
}: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="animate-fade-up rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400/70" />
          <h2 className="text-sm font-semibold tracking-wide text-slate-200">
            Generated copy
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={loading}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Regenerate
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent/25"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-100">
        {content}
      </p>
    </div>
  );
}
