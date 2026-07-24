# Pitchcrafts Gamify

**Pitchcrafts Gamify** is a gamified startup-learning application designed to help aspiring founders, students, and early-stage entrepreneurs master key business concepts through realistic startup simulation, consequences, and interactive challenges.

It is **not** a traditional course website.

## Core Gameplay Loop

`Situation → Action → Consequence → Explanation → Reward → Progression`

## Technology Baseline

- **Framework:** Next.js App Router (TypeScript in strict mode)
- **Styling:** Tailwind CSS, custom design tokens, shadcn/ui
- **Backend Services:** Supabase (Database, Auth, Server-Authoritative Logic)
- **Testing:** Vitest, React Testing Library, Playwright
- **CI/CD:** GitHub Actions

## Repository Setup & Local Development

1. **Install Dependencies:**

   ```bash
   npm install
   ```

2. **Run Local Development Server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

3. **Run Lint & Typecheck:**

   ```bash
   npm run lint
   npm run typecheck
   ```

4. **Run Unit & Integration Tests:**

   ```bash
   npm run test
   ```

5. **Run End-to-End Smoke Tests:**

   ```bash
   npm run test:e2e
   ```

6. **Production Build:**
   ```bash
   npm run build
   ```

## Documentation

Start by reading `docs/00_START_HERE.md` and `docs/09_CURRENT_STATE.md`.

- Product Requirements: `docs/02_PRODUCT_REQUIREMENTS.md`
- Technical Architecture: `docs/04_TECHNICAL_ARCHITECTURE.md`
- Decision Log: `docs/10_DECISION_LOG.md`
- New Chat Handoff: `docs/13_NEW_CHAT_HANDOFF.md`
- Antigravity Master Prompt: `docs/14_ANTIGRAVITY_MASTER_PROMPT.md`
