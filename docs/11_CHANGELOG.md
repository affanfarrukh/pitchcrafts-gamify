# 11 — Changelog

## [Task 001R2 — Foundation Finalisation] — 2026-07-24

### Fixed

- Updated `.env.example` with empty placeholder strings.
- Enhanced `src/config/env.ts` to reject template credentials (`your-supabase-project`, `your-anon-key`, `your-service-role-key`, `placeholder`, `unconfigured`).
- Removed fake fallback client factories (`unconfigured.supabase.local`) in browser and server Supabase client factories; thrown explicit configuration error if invoked while unconfigured.
- Connected `DialogTitle` (`aria-labelledby`) and `DialogDescription` (`aria-describedby`) dynamically in `src/components/ui/dialog.tsx`.
- Expanded Playwright e2e suite (`tests/e2e/smoke.spec.ts`) with zero horizontal overflow assertions (`scrollWidth <= clientWidth`) across Desktop and Mobile Chrome projects for all routes.
- Expanded Vitest unit test suite (`env.test.ts`, `Dialog.test.tsx`, `middleware.test.ts`) to test template credentials, `aria-labelledby`/`aria-describedby`, backdrop clicks, and unconfigured middleware behavior.
- Synchronized documentation state across `docs/09_CURRENT_STATE.md`, `docs/12_QUALITY_AND_RELEASE_CHECKLIST.md`, `docs/13_NEW_CHAT_HANDOFF.md`, `docs/PROJECT_MANIFEST.json`, and `docs/PROJECT_CONTEXT.json`.

## [Task 001R — Foundation Remediation] — 2026-07-24

### Fixed

- Established `main` as remote default branch on GitHub and aligned local/remote branch tracking (`main` base, `chore/task-001-project-foundation` feature branch).
- Recorded Decision 003 in `docs/10_DECISION_LOG.md` for repository bootstrap.
- Removed machine-specific `D:\.playwright-browsers` path from `playwright.config.ts` for full cross-platform portability.
- Added Linux Playwright e2e test execution step to `.github/workflows/ci.yml`.
- Created central environment configuration module `src/config/env.ts` and updated browser, server, and middleware Supabase factories.
- Updated middleware to skip `supabase.auth.getUser()` when unconfigured, preventing fake network requests.
- Added route group layouts `src/app/(auth)/layout.tsx` and `src/app/(game)/layout.tsx`, root loading skeleton `src/app/loading.tsx`, and Inter font integration via `next/font/google`.
- Corrected Dialog accessibility (`role="dialog"`, `aria-modal="true"`, focus trap, Escape key listener, backdrop close).
- Corrected Tooltip accessibility (`aria-describedby` trigger binding).
- Fixed form input label associations (`htmlFor` / `id`) on `/login` and `/signup`.
- Eliminated invalid nested `<button>` elements inside Next.js `<Link>` tags across all page components.

## [Task 001 — Initial Foundation] — 2026-07-24

### Added

- Initialized Next.js App Router root application with TypeScript (strict mode), Tailwind CSS, ESLint, and Prettier.
- Created custom design tokens matching approved visual direction (`#fffcf5` background, `#704bd7` primary purple, `#ffd75e` yellow, hard dark borders, hard shadows, rounded corners).
- Added foundational `shadcn/ui` components (`Button`, `Card`, `Badge`, `Progress`, `Dialog`, `Input`, `Separator`, `Skeleton`, `Tooltip`).
- Added reusable game components (`AppContainer`, `GameCard`, `SectionHeading`, `PrimaryButton`, `OutlineButton`, `PlaceholderAvatar`, `MetricCard`).
- Implemented separated browser and server Supabase client abstractions (`src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`) and middleware session foundation (`src/middleware.ts`).
- Created `.env.example` with Supabase environment variables.
- Created minimal responsive placeholder routes: `/`, `/login`, `/signup`, `/app/dashboard`, `/app/map`, `/app/play`, `/admin`, and custom `not-found`.
- Configured Vitest, React Testing Library, and Playwright with unit test (`GameCard.test.tsx`), integration route test (`dashboard.test.tsx`), and e2e smoke test (`smoke.spec.ts`).
- Created GitHub Actions CI pipeline `.github/workflows/ci.yml`.
- Established complete 19-document documentation system under `docs/`.
