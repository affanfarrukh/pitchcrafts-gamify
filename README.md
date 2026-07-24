# Pitchcrafts Gamify

**Pitchcrafts Gamify** is a gamified startup-learning application designed to help aspiring founders, students, and early-stage entrepreneurs master key business concepts through realistic startup simulation, consequences, and interactive challenges.

It is **not** a traditional course website.

## Project Identity & Roles

- **Product Name:** Pitchcrafts Gamify (Never use "Founder Quest" as product branding)
- **Repository:** `affanfarrukh/pitchcrafts-gamify`
- **Default Branch:** `main`
- **Active Task Branch:** `chore/task-001-project-foundation`
- **Product Owner:** Affan Farrukh
- **Product Manager:** ChatGPT
- **Developer:** Antigravity

## Core Gameplay Loop

`Situation → Action → Consequence → Explanation → Reward → Progression`

## Technology Baseline

- **Framework:** Next.js App Router (TypeScript in strict mode)
- **Styling:** Tailwind CSS, custom design tokens, shadcn/ui
- **Backend Services:** Supabase (Database, Auth, Server-Authoritative Logic)
- **Testing:** Vitest, React Testing Library, Playwright
- **CI/CD:** GitHub Actions

## Repository Structure

```text
pitchcrafts-gamify/
├── .github/
│   └── workflows/ci.yml       # GitHub Actions CI pipeline
├── docs/                      # Mandatory project documentation
│   ├── 00_START_HERE.md
│   ├── 01_PRODUCT_CHARTER.md
│   ├── 02_PRODUCT_REQUIREMENTS.md
│   ├── 03_EXPERIENCE_AND_DESIGN_SYSTEM.md
│   ├── 04_TECHNICAL_ARCHITECTURE.md
│   ├── 05_DATA_MODEL.md
│   ├── 06_GAME_ENGINE_SPEC.md
│   ├── 07_CONTENT_AND_CURRICULUM_SYSTEM.md
│   ├── 08_DELIVERY_ROADMAP.md
│   ├── 09_CURRENT_STATE.md
│   ├── 10_DECISION_LOG.md
│   ├── 11_CHANGELOG.md
│   ├── 12_QUALITY_AND_RELEASE_CHECKLIST.md
│   ├── 13_NEW_CHAT_HANDOFF.md
│   ├── 14_ANTIGRAVITY_MASTER_PROMPT.md
│   ├── PROJECT_MANIFEST.json
│   ├── PROJECT_CONTEXT.json
│   └── tasks/
│       └── 001_PROJECT_FOUNDATION.md
├── src/
│   ├── app/
│   │   ├── (auth)/            # Auth routes & layout shell
│   │   ├── (game)/            # Game app routes & navigation shell
│   │   ├── (marketing)/       # Marketing landing page
│   │   ├── admin/             # Admin content management
│   │   ├── loading.tsx        # Root loading skeleton
│   │   ├── not-found.tsx      # Custom 404 page
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                # Accessible shadcn/ui components
│   │   ├── layout/            # Responsive containers
│   │   └── game/              # Reusable gamified UI components
│   ├── config/                # Environment validation module
│   └── lib/
│       ├── supabase/          # Client & server Supabase factories
│       └── utils.ts
└── tests/                     # Unit, integration, and e2e smoke tests
```

## Source-of-Truth Rules & Documentation Protocol

1. **Repository Supremacy:** Committed repository documentation overrides conversational memory.
2. **Planned vs. Implemented:** Planned features must never be described as implemented work.
3. **Mandatory Updates:** After every meaningful task, developers must update `docs/09_CURRENT_STATE.md`, `docs/11_CHANGELOG.md`, `docs/13_NEW_CHAT_HANDOFF.md`, `docs/PROJECT_MANIFEST.json`, and `docs/PROJECT_CONTEXT.json`.
4. **Decision Log Enforcement:** Any scope, architecture, schema, or UX change requires an entry in `docs/10_DECISION_LOG.md`.

## Local Development & Environment Setup

1. **Copy Environment Template:**

   ```bash
   cp .env.example .env.local
   ```

2. **Install Dependencies:**

   ```bash
   npm install
   ```

3. **Run Local Development Server:**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` in your browser.

4. **Code Quality Checks:**

   ```bash
   npm run format:check
   npm run lint
   npm run typecheck
   ```

5. **Run Unit & Integration Tests:**

   ```bash
   npm run test
   ```

6. **Run Playwright E2E Smoke Tests:**

   ```bash
   npx playwright install --with-deps chromium
   npm run test:e2e
   ```

7. **Production Build:**
   ```bash
   npm run build
   ```
