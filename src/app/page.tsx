import { Generator } from "@/components/Generator";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <header className="mb-10 sm:mb-14">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-300">
          <span className="flex h-1.5 w-1.5 rounded-full bg-accent-glow shadow-[0_0_8px] shadow-accent-glow" />
          AI-powered copywriting
        </div>
        <h1 className="bg-gradient-to-br from-white via-white to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          Copyforge
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-400">
          Turn a one-line brief into publish-ready marketing and social copy.
          Pick a format, dial in the tone, and let the model do the writing.
        </p>
      </header>

      <Generator />

      <footer className="mt-16 border-t border-white/5 pt-6 text-center text-xs text-slate-500">
        Built with Next.js, TypeScript &amp; OpenAI — a portfolio demo by Ahmad
        Ayyoub.
      </footer>
    </main>
  );
}
