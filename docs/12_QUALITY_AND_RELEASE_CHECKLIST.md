# 12 — Quality and Release Checklist

## Required Quality Gates for Every Task

- [x] ESLint passes with zero warnings/errors (`npm run lint`)
- [x] TypeScript strict typecheck passes (`npm run typecheck`)
- [x] Prettier format check passes (`npm run format:check`)
- [x] Vitest unit and integration tests pass (`npm run test`)
- [x] Playwright smoke tests pass (`npm run test:e2e`)
- [x] Production build succeeds (`npm run build`)
- [x] Service-role key check confirms `SUPABASE_SERVICE_ROLE_KEY` is not present in browser bundles
- [x] Placeholder cartoon avatars used (no realistic portrait photography)
- [x] Central environment module handles unconfigured Supabase credentials without fake network requests
- [x] Accessible Dialog (`role="dialog"`, `aria-modal`, focus trap) and Tooltip (`aria-describedby`) behavior verified
- [x] Route group layouts `(auth)` and `(game)` plus root `loading.tsx` exist
- [x] Form input labels connected via `htmlFor` and `id`
- [x] No nested `<button>` inside `<Link>` elements
- [x] Documentation updated in `docs/` and committed together with code
- [x] GitHub Actions CI pipeline runs and passes on GitHub
