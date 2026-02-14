# CoachCraft Toolkit

CoachCraft Toolkit is a production-ready coaching utility web app built with Next.js. It provides client-side calculators for nutrition, strength, conditioning, and monitoring workflows.

## Features

- Multi-tool calculator suite with consistent UX
- Global units toggle (metric/imperial where relevant)
- Tool search/filter on `/tools`
- Favorites and recent tools (localStorage)
- Copy-result and reset controls per calculator
- Input validation with Zod and user-friendly error messages
- Assumptions and references on every tool page
- Mobile-friendly responsive UI

## V1 Calculators

- BMR (Mifflin-St Jeor, Katch-McArdle)
- TDEE
- Macro calculator
- One Rep Max (Epley, Brzycki)
- Powerlifting Score (DOTS)
- Target Heart Rate Zones (Karvonen)
- Body Fat from Calipers (Jackson-Pollock 3-site)
- Sweat Rate & Hydration
- Target Body Weight
- Plate Calculator
- Pace Converter

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- shadcn/ui-style component primitives
- Zod validation
- Vitest + Testing Library
- ESLint + Prettier

## Local Development

## Prerequisites

- Node.js 20+
- npm 10+

## Install and Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Scripts

- `npm run dev`: start dev server
- `npm run build`: production build (webpack mode)
- `npm run start`: run built app
- `npm run lint`: ESLint checks
- `npm run typecheck`: TypeScript checks
- `npm test`: run unit and smoke tests
- `npm run test:watch`: run tests in watch mode
- `npm run format`: format code with Prettier

## How to Add a New Tool

1. Create a pure calculation module in `lib/calculations/<tool>.ts` with Zod schema.
2. Add unit tests in `tests/calculations/<tool>.test.ts` (normal, edge, invalid).
3. Add tool metadata in `lib/tools.ts`.
4. Create route at `app/tools/<slug>/page.tsx` using `ToolShell`.
5. Add assumptions/references and copy/reset behavior.
6. Update `docs/CALCULATOR_NOTES.md`.

## Documentation

- `docs/CALCULATOR_NOTES.md`
- `docs/VERCEL_DEPLOYMENT.md`
- `docs/FUTURE_ENHANCEMENTS_TODO.md`

## Disclaimer

All outputs are estimates for coaching use and are not medical advice.
