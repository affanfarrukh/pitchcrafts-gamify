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
- [x] Documentation updated in `docs/` and committed together with code.
