# 11 — Changelog

## [Task 001] — 2026-07-24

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
