# Is it worth it?

A financial education web app that helps you decide whether a purchase is a good decision before you buy it.

## 📋 Summary

<!--ts-->

- [Status](#status)
- [Stacks](#stacks)
- [Project Overview](#project-overview)
- [Demo](#demo)
- [Features](#features)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)

<!--te-->

## 🧭 Status

- 🚧🏗️ Work in progress

## <a id="project-overview"></a>🧩 Project Overview

**Is it worth it?** answers a simple, everyday question: _should I buy this?_ You describe the item you want, your monthly income, fixed expenses, debts, and savings, and the app calculates how the purchase impacts your financial health. It then generates a personalized financial diagnosis powered by Google Gemini, telling you (in plain, friendly Portuguese) whether the purchase is **safe**, needs **attention**, or is **dangerous** for your budget.

The project was built as a portfolio piece to demonstrate full-stack reasoning: deterministic financial calculations on the client, a structured AI prompt pipeline, and a serverless API endpoint.

## <a id="demo"></a>🎬 Demo

Live demo: [https://is-it-worth-it-murex.vercel.app](https://is-it-worth-it-murex.vercel.app)

Screenshots:

### Desktop

| Home                               | Result                                 | History                                  |
| ---------------------------------- | -------------------------------------- | ---------------------------------------- |
| ![Home](docs/screenshots/home.png) | ![Result](docs/screenshots/result.png) | ![History](docs/screenshots/history.png) |

### Mobile

| Home                                      | Result                                        | History                                         |
| ----------------------------------------- | --------------------------------------------- | ----------------------------------------------- |
| ![Home](docs/screenshots/home-mobile.png) | ![Result](docs/screenshots/result-mobile.png) | ![History](docs/screenshots/history-mobile.png) |

## <a id="features"></a>✨ Features

- **Guided purchase simulation:** a step-by-step form collects the item, its price, income, work hours, fixed expenses, committed income (loans/installments), and monthly savings.
- **Deterministic financial math:** computes free income, expense/savings percentages, how many working hours the purchase costs, and its projected investment return over 1 year.
- **AI-powered financial diagnosis:** a structured prompt asks Gemini to classify the purchase as `safe`, `attention`, or `danger` using the 50/30/20 budgeting rule, and returns sections for feasibility, diagnosis, suggestions, investment insight, and motivation.
- **Simulation history:** every simulation is saved locally (no account needed) and can be revisited, with the AI insight attached.
- **Dark/light theme:** user-selectable theme persisted across sessions.
- **Brazilian Portuguese UX:** currency masks (`R$ 1.234,56`), pt-BR number formatting, and AI responses in Brazilian Portuguese.
- **Responsive design:** built with Tailwind CSS 4 and works on mobile and desktop.

## <a id="how-it-works"></a>⚙️ How It Works

1. The user fills the multi-step form (`src/data/simulation.ts` defines the steps and fields).
2. `calculatePurchaseImpact()` (`src/utils/currency.ts`) computes the raw numbers: hourly rate, hours of work needed for the purchase, free income, and key percentages.
3. `buildAIPrompt()` (`src/data/aiPrompt.ts`) injects those numbers into a detailed prompt with a strict JSON response schema and classification rules based on the 50/30/20 rule.
4. The frontend POSTs the prompt to `/api/generate-insight`, a serverless function (`api/generate-insight.ts`) that calls the Gemini API (`gemini-3.5-flash-lite`) via `@google/genai`.
5. The structured JSON is parsed into an `InsightData` object and rendered as cards: feasibility badge, financial diagnosis, suggestions, investment projections, and a closing motivation message.
6. The simulation (with its insight, if generated) is persisted in `localStorage` and listed on the History page.

## <a id="tech-stack"></a>🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, React Router 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`), custom theme tokens in `src/styles/theme.css`
- **AI:** Google Gemini (`@google/genai`) through a Vite/Vercel serverless function
- **Icons:** Lucide React
- **Tooling:** ESLint 10 + Prettier 3 (with `prettier-plugin-tailwindcss` and import sorting), pnpm
- **Deployment:** Vercel

## <a id="getting-started"></a>🚀 Getting Started

Prerequisites: Node.js 26.x and pnpm.

```bash
# Install dependencies
pnpm install

# Copy the environment variables
cp .env.example .env.local   # or create it manually (see below)

# Start the dev server
pnpm dev
```

The app runs at `http://localhost:5173` (or the port Vite prints).

Other useful commands:

```bash
pnpm build    # type-check (tsc -b) and production build
pnpm lint     # ESLint
pnpm preview  # preview the production build locally
```

> Note: the AI insight feature requires a valid `GEMINI_API_KEY`. Without it, the rest of the app still works, but insight generation returns an error. During `pnpm dev`, Vite serves `/api/*` locally (see `vite.config.ts`), so no Vercel deploy is needed to test the full flow.

## <a id="environment-variables"></a>🔐 Environment Variables

Create a `.env.local` file in the project root:

| Variable         | Required              | Description                                                                                    |
| ---------------- | --------------------- | ---------------------------------------------------------------------------------------------- |
| `GEMINI_API_KEY` | Yes (for AI insights) | API key for the Google Gemini API. Get one at [Google AI Studio](https://aistudio.google.com). |

When deployed on Vercel, set the same variable in the project's environment settings.

## <a id="project-structure"></a>📁 Project Structure

```
is-it-worth-it/
├── api/
│   └── generate-insight.ts        # Serverless endpoint that calls the Gemini API
├── public/                        # Static assets (favicon, icons)
├── src/
│   ├── components/
│   │   ├── Insight/               # AI insight display (content, error state)
│   │   ├── SimulationHistory/     # History card component
│   │   ├── layout/                # Root layout
│   │   ├── simulation/            # Multi-step form, progress bar, hero
│   │   ├── simulationResults/     # Result cards (AI insight, summary)
│   │   └── ui/                    # Reusable UI primitives (Button, Input, Dialog, Badge, ...)
│   ├── context/theme/             # Theme provider and context (light/dark)
│   ├── data/
│   │   ├── simulation.ts          # Form step definitions and types
│   │   └── aiPrompt.ts            # Prompt builder + JSON response schema
│   ├── hooks/
│   │   ├── useInsight.tsx         # Insight generation flow
│   │   ├── useSimulationStorage.tsx # localStorage persistence for simulations
│   │   └── useTheme.tsx           # Theme hook
│   ├── pages/
│   │   ├── SimulationFormPage.tsx     # Home — the purchase form
│   │   ├── SimulationResultPage.tsx   # Result page (/result/:id)
│   │   └── SimulationHistoryPage.tsx  # History page (/history)
│   ├── services/
│   │   └── aiService.ts           # Client for POST /api/generate-insight
│   ├── styles/theme.css           # Design tokens / theme variables
│   ├── utils/currency.ts          # Currency masks + purchase impact calculations
│   ├── routes.tsx
│   └── main.tsx
├── .env.local                     # Local env vars (gitignored)
├── index.html
├── vite.config.ts                 # Vite config with "@" path alias
└── package.json
```

## <a id="future-improvements"></a>🔮 Future Improvements

- **i18n:** extract strings to support English.
- **Tests:** add unit tests.
