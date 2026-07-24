# Task 001 — Pitchcrafts Gamify Project Foundation

## Project identity

- **Product:** Pitchcrafts Gamify
- **Repository:** `affanfarrukh/pitchcrafts-gamify`
- **Clone URL:** `https://github.com/affanfarrukh/pitchcrafts-gamify.git`
- **Default branch:** `main`
- **Product Owner:** Affan Farrukh
- **Product Manager:** ChatGPT
- **Developer:** Antigravity

Pitchcrafts Gamify is a gamified startup-learning application. Users learn startup concepts by making decisions, solving challenges, seeing consequences, receiving explanations, earning rewards, and progressing through a fictional startup journey.

The product must not become a traditional course website.

Core loop:

`Situation → Action → Consequence → Explanation → Reward → Progression`

## Naming rule

The official product name is **Pitchcrafts Gamify**. Do not use “Founder Quest” as product branding in code, metadata, documentation, tests, or UI. Gameplay terms such as Founder XP, Founder Level, and Founder Energy are allowed.

## Objective

Use the existing GitHub repository and establish the technical, documentation, testing, design-token, and project-management foundation required for future development.

This task is limited to foundation work. Do not build production authentication, the complete landing page, the mission engine, database schema, rewards, or real game progression.

## Repository rules

- Use the existing repository; do not create another repository.
- The repository root must be the Next.js application root.
- Do not create a nested application folder.
- Inspect existing files before editing them.
- Prefer branch `chore/task-001-project-foundation` and open a pull request into `main`.
- Code and documentation must be committed together.

## Technology baseline

Use stable versions of:

- Next.js App Router
- TypeScript in strict mode
- Tailwind CSS
- shadcn/ui
- Supabase client foundations
- ESLint
- Prettier
- Vitest
- React Testing Library
- Playwright
- GitHub Actions
- npm unless the repository already establishes another package manager

Document dnd-kit, Recharts, Supabase migrations, generated database types, and Vercel as planned later. Do not install unnecessary dependencies in Task 001.

## Product guardrails

The product must remain gamified, startup-specific, action-oriented, beginner-friendly, database-driven, secure, modular, maintainable, and educational without feeling like a course catalogue.

The frontend must never authoritatively apply XP, coins, badges, unlocks, startup cash, or startup metric consequences. Trusted server-side logic will own those changes.

## Approved visual direction

Use these foundations:

- background `#fffcf5`
- surface `#fffdf8`
- primary text `#101010`
- secondary text `#343434`
- purple `#704bd7`
- purple dark `#5532b8`
- purple light `#a78bfa`
- yellow `#ffd75e`
- sky blue `#6ed0f5`
- green `#69d3a2`
- orange `#ff9f5c`
- border `#141414`
- radii `9px`, `14px`, `24px`
- card shadow `0 4px 0 rgba(20, 20, 20, 0.14)`

Use warm cream surfaces, dark visible borders, rounded cards, subtle hard-edged shadows, tactile buttons, and cartoon-avatar placeholders. Do not use realistic portrait photography. The supplied image is visual inspiration only and contains outdated branding.

## Scope

### 1. Next.js foundation

Create a Next.js App Router application at repository root with TypeScript, Tailwind, `src/`, ESLint, import aliases, and server/client component support.

### 2. shadcn/ui

Initialise shadcn/ui and add only a small foundational set, such as Button, Card, Badge, Progress, Dialog, Input, Separator, Skeleton, and Tooltip.

### 3. Supabase foundations

Create separated browser and server client foundations, session/middleware foundations, and environment handling.

Create `.env.example` containing:

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

The service-role key must never enter browser code. The build and tests must work without real credentials during this task. Do not create production tables, policies, or migrations.

### 4. Source structure

Use a maintainable structure similar to:

```text
src/
├── app/
│   ├── (marketing)/
│   ├── (auth)/
│   ├── (game)/
│   ├── admin/
│   ├── api/
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/
│   ├── layout/
│   ├── marketing/
│   ├── game/
│   └── challenges/
├── features/
│   ├── auth/
│   ├── missions/
│   ├── progression/
│   ├── rewards/
│   └── startup-simulation/
├── lib/
│   ├── supabase/
│   ├── validation/
│   ├── game-engine/
│   └── utils/
├── types/
└── config/

supabase/
├── migrations/
└── seed/

tests/
├── unit/
├── integration/
└── e2e/
```

Avoid large empty directory trees without explanatory placeholder files.

### 5. Structural routes

Create minimal responsive placeholders for:

- `/`
- `/login`
- `/signup`
- `/app/dashboard`
- `/app/map`
- `/app/play`
- `/admin`

Demonstrate the approved tokens, route-group layouts, page containers, navigation shells, loading states, not-found handling, and accessible card/button styles. Do not build the complete landing page.

### 6. Reusable design foundations

Create components such as:

- `AppContainer`
- `GameCard`
- `SectionHeading`
- `PrimaryButton`
- `OutlineButton`
- `PlaceholderAvatar`
- `MetricCard`

Use semantic HTML, visible focus states, keyboard support, and mobile-safe layouts.

### 7. Quality and tests

Configure scripts equivalent to:

```text
npm run dev
npm run build
npm run lint
npm run typecheck
npm run format
npm run test
npm run test:e2e
```

Configure Vitest, React Testing Library, and Playwright. Add at least one reusable-component test, one route-rendering test, and one Playwright public-route smoke test.

### 8. GitHub Actions

Add CI for dependency installation, lint, typecheck, unit tests, and production build. Do not add automated deployment.

### 9. Documentation

Create and maintain:

```text
README.md
docs/00_START_HERE.md
docs/01_PRODUCT_CHARTER.md
docs/02_PRODUCT_REQUIREMENTS.md
docs/03_EXPERIENCE_AND_DESIGN_SYSTEM.md
docs/04_TECHNICAL_ARCHITECTURE.md
docs/05_DATA_MODEL.md
docs/06_GAME_ENGINE_SPEC.md
docs/07_CONTENT_AND_CURRICULUM_SYSTEM.md
docs/08_DELIVERY_ROADMAP.md
docs/09_CURRENT_STATE.md
docs/10_DECISION_LOG.md
docs/11_CHANGELOG.md
docs/12_QUALITY_AND_RELEASE_CHECKLIST.md
docs/13_NEW_CHAT_HANDOFF.md
docs/14_ANTIGRAVITY_MASTER_PROMPT.md
docs/PROJECT_MANIFEST.json
docs/PROJECT_CONTEXT.json
docs/tasks/001_PROJECT_FOUNDATION.md
```

Save this task specification as `docs/tasks/001_PROJECT_FOUNDATION.md`.

The missing documentation must consistently record product scope, design direction, planned data model, game-engine rules, roadmap, decisions, quality requirements, status, and handoff. Planned features must not be described as implemented.

## Out of scope

Do not build:

- production authentication;
- Supabase schema or RLS policies;
- mission submission or validation;
- XP, coins, badges, or real unlocks;
- the complete marketing landing page;
- final cartoon artwork;
- admin CRUD;
- analytics integration;
- payments;
- leaderboards;
- AI features;
- production deployment.

## Acceptance criteria

1. Existing repository is used.
2. Next.js app exists at repository root.
3. TypeScript strict mode is active.
4. Tailwind and shadcn/ui work.
5. Browser and server Supabase foundations are separated.
6. `.env.example` contains no secrets.
7. All placeholder routes render.
8. Approved design tokens are visible.
9. Cartoon placeholders replace realistic photos.
10. Vitest, React Testing Library, and Playwright are configured.
11. At least three automated tests pass.
12. GitHub Actions workflow exists.
13. All required documentation exists.
14. Documentation distinguishes planned and implemented work.
15. Build, lint, typecheck, unit tests, and Playwright smoke test pass.
16. Changes are committed and pushed.
17. Pull request and commit SHA are reported.
18. Antigravity stops after reporting and does not begin another feature.

## Required checks

Run and report:

- clean dependency installation;
- development-server startup;
- production build;
- lint;
- typecheck;
- unit tests;
- Playwright smoke test;
- `/`, `/login`, `/app/dashboard`, and `/admin` rendering;
- mobile-width smoke check;
- missing-environment behaviour;
- confirmation that service-role usage is server-only.

## Mandatory documentation updates before completion

Update:

- `docs/09_CURRENT_STATE.md`
- `docs/10_DECISION_LOG.md`
- `docs/11_CHANGELOG.md`
- `docs/13_NEW_CHAT_HANDOFF.md`
- `docs/PROJECT_MANIFEST.json`
- `docs/PROJECT_CONTEXT.json`

At completion, set the latest commit SHA in `PROJECT_CONTEXT.json` and accurately record the pull-request status.

## Required completion report

Return exactly:

1. Implementation summary
2. Repository and branch
3. Commit SHA
4. Pull request
5. Files created
6. Files modified
7. Routes created
8. Dependencies added
9. Supabase foundation
10. Testing configuration
11. Test commands and results
12. Build, lint, and typecheck results
13. Documentation created or updated
14. Security review
15. Known issues
16. Deviations from the task
17. Recommended next task

Do not claim completion if checks, documentation, commit, push, or pull request are incomplete. Do not begin the recommended next task.
