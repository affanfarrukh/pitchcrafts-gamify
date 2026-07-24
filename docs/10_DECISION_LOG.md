# 10 — Decision Log

## Decision 001 — Technical Stack & Visual Baseline Selection

- **Date:** 2026-07-24
- **Status:** Approved
- **Context:** Pitchcrafts Gamify requires a modern, responsive web application baseline with gamified aesthetics.
- **Decision:** Use Next.js App Router, TypeScript strict mode, Tailwind CSS with hard-edged outlines and shadows (`#fffcf5` background, `#704bd7` primary purple, `#ffd75e` yellow), shadcn/ui foundation components, separated Supabase SSR client factories, Vitest, React Testing Library, and Playwright.

## Decision 002 — Product Naming Enforcement

- **Date:** 2026-07-24
- **Status:** Approved
- **Context:** Legacy documentation referenced "Founder Quest".
- **Decision:** Official product name is strictly **Pitchcrafts Gamify**. Never use "Founder Quest" as product branding in code, metadata, documentation, tests, or UI. Gameplay terms such as Founder XP, Founder Level, and Founder Energy are permitted.
