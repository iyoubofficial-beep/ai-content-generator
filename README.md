# Copyforge — AI Content Generator

> Turn a one-line brief into publish-ready marketing and social copy, with tone and format controls.

Copyforge is a small, focused Next.js app that generates marketing copy — social posts, product descriptions, and email copy — from a short brief using an LLM. Describe what you're promoting, pick a content type, tone, and length, and get ready-to-ship copy you can copy or regenerate in one click.

[![CI](https://github.com/iyoubofficial-beep/ai-content-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/iyoubofficial-beep/ai-content-generator/actions/workflows/ci.yml)

---

## Features

- **Three content formats** — social post, product description, and email copy, each with format-aware prompting (hooks + hashtags for social, subject lines for email, etc.).
- **Tone controls** — professional, friendly, playful, bold, or luxury.
- **Length controls** — short, medium, or long, which also caps the model's token budget.
- **Clean prompt builder** — a pure, deterministic `buildPrompt` module that turns UI inputs into a well-structured LLM prompt (fully unit-tested).
- **Robust API route** — input validation, typed error responses, and graceful handling of a missing API key.
- **Copy & regenerate** — one-click clipboard copy and instant regeneration from the result card.
- **Polished UI** — a tasteful, intentional dark interface built with Tailwind CSS, with micro-interactions and a responsive two-column layout.

## Tech Stack

| Layer        | Choice                                          |
| ------------ | ----------------------------------------------- |
| Framework    | Next.js 15 (App Router)                         |
| Language     | TypeScript (strict mode)                        |
| UI           | React 19 + Tailwind CSS                         |
| LLM          | OpenAI (`gpt-4o-mini` via the official SDK)     |
| API          | Next.js Route Handler (`/api/generate`)         |
| Tests        | Vitest                                          |
| CI           | GitHub Actions (lint + unit tests)              |

## Getting Started

### Prerequisites

- Node.js 22+
- An OpenAI API key

### 1. Install

```bash
git clone https://github.com/iyoubofficial-beep/ai-content-generator.git
cd ai-content-generator
npm install
```

### 2. Configure your environment

```bash
cp .env.example .env.local
```

Then open `.env.local` and add your OpenAI API key:

```bash
OPENAI_API_KEY=sk-your-key-here
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command          | What it does                          |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Start the dev server                  |
| `npm run build`  | Production build                      |
| `npm start`      | Run the production build              |
| `npm run lint`   | Lint with ESLint                      |
| `npm test`       | Run the Vitest unit suite             |

## Screenshots

> _Placeholder — add a screenshot of the running app here._

```
docs/screenshot.png
```

<!-- ![Copyforge UI](docs/screenshot.png) -->

## How It Works

```
┌────────────┐     ┌──────────────────┐     ┌─────────────────┐     ┌────────────┐
│  UI inputs │ ──▶ │  /api/generate   │ ──▶ │  validateInput  │ ──▶ │ buildPrompt│
│ brief/type │     │  (route handler) │     │  (pure, typed)  │     │  (pure)    │
│ tone/length│     └──────────────────┘     └─────────────────┘     └─────┬──────┘
└────────────┘                                                            │
                                                                          ▼
                                                              ┌────────────────────┐
                                                              │  OpenAI Chat API   │
                                                              │  → generated copy  │
                                                              └────────────────────┘
```

1. The single-page UI collects a **brief**, **content type**, **tone**, and **length**.
2. On submit, the client POSTs JSON to the **`/api/generate`** route handler.
3. The route **validates and normalizes** the payload with a pure `validateInput` function (`src/lib/validate.ts`) — bad input returns a typed `400` with a clear message.
4. A pure, deterministic **`buildPrompt`** function (`src/lib/prompt.ts`) composes a format-aware, tone-aware prompt. This is the testable core of the app — no network, no API key needed.
5. The server calls **OpenAI** (`src/lib/openai.ts`), reading `OPENAI_API_KEY` from the environment, and streams back the generated copy.
6. The result renders in a card with **copy** and **regenerate** actions.

The validation and prompt-building logic are split into pure functions specifically so they can be **unit-tested without any API key** — see `tests/`.

## Portfolio Demo Note

This is a portfolio project built to demonstrate a clean, production-shaped Next.js + TypeScript codebase: typed boundaries, pure and unit-tested core logic, a real API integration behind an environment variable, and CI that runs green on every push. It is intentionally small and focused rather than feature-complete — running it live requires your own OpenAI API key.

## License

MIT © 2026 Ahmad Ayyoub
