# 11 — Changelog

## [Task 001 Remediation] — 2026-07-24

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
- Expanded test suite to 11 unit/integration tests covering env, middleware, Dialog/Tooltip accessibility, form inputs, loading skeleton, and 404 routes.
- Removed duplicate document `docs/TASK_001_PROJECT_FOUNDATION.md` (retaining `docs/tasks/001_PROJECT_FOUNDATION.md`).
- Expanded `README.md`, `docs/00_START_HERE.md`, and `docs/PROJECT_MANIFEST.json` with baseline facts and source-of-truth rules.
