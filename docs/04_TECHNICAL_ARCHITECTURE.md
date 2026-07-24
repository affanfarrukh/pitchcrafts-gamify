# Technical Architecture

## Document status

- **Product:** Pitchcrafts Gamify
- **Status:** Approved architectural baseline
- **Implementation status:** Planned; foundation not yet reviewed
- **Repository:** `affanfarrukh/pitchcrafts-gamify`
- **Last reviewed:** 2026-07-24

This document defines intended architecture. It does not prove implementation.

## Stack

### Application

- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- shadcn/ui
- dnd-kit
- Recharts

### Backend and data

- Supabase Auth
- Supabase Postgres
- Supabase RLS
- Supabase Storage only when required
- Server Actions, Route Handlers, Postgres functions, or Edge Functions
- generated Supabase TypeScript types

### Quality and delivery

- ESLint
- Prettier
- Vitest
- React Testing Library
- Playwright
- GitHub Actions
- Vercel

## Architecture principles

1. Mission content lives in the database.
2. Challenge behaviour lives in reusable components.
3. Rewards and consequences run in trusted server-side code.
4. Correct answers are not exposed before submission.
5. User-owned data uses RLS.
6. Every schema change is a migration.
7. Important writes are transactional.
8. Documentation changes with implementation.
9. Browser and server Supabase clients are separated.
10. Service-role credentials never enter browser bundles.
11. Planned architecture must not be mistaken for implemented work.
12. The frontend may display consequences but may not authoritatively apply them.
13. Replay-sensitive writes are idempotent.
14. Content is versioned so published changes do not corrupt existing attempts.

## System overview

```text
Browser
  ↓
Next.js App Router
  ├── Server Components for secure reads
  ├── Client Components for interaction
  └── Server Actions / Route Handlers for submissions
  ↓
Trusted validation and game services
  ↓
Supabase Auth + Postgres + RLS
```

## Client responsibilities

- render safe published content;
- render startup state and progress;
- collect input;
- provide accessible interaction;
- show loading, empty, error, success, and consequence states;
- submit authenticated requests.

## Server responsibilities

- verify identity;
- verify mission access;
- load protected validation rules;
- validate answers;
- calculate deterministic scores;
- apply consequences and rewards transactionally;
- enforce idempotency;
- record attempts and audit events;
- return safe response data.

## Application modules

- Marketing
- Authentication
- User profiles
- Startup simulation
- Worlds and missions
- Challenge renderer
- Validation engine
- Progression and rewards
- Skills and badges
- Admin content builder
- Analytics
- Audit and observability

## Suggested structure

```text
src/
├── app/
│   ├── (marketing)/
│   ├── (auth)/
│   ├── (game)/
│   ├── admin/
│   └── api/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── game/
│   ├── challenges/
│   └── admin/
├── features/
│   ├── auth/
│   ├── profiles/
│   ├── missions/
│   ├── progression/
│   ├── rewards/
│   └── startup-simulation/
├── lib/
│   ├── supabase/
│   ├── game-engine/
│   ├── calculations/
│   ├── validation/
│   ├── security/
│   └── utils/
├── types/
└── config/

supabase/
├── migrations/
├── seed/
└── functions/

tests/
├── unit/
├── integration/
└── e2e/
```

## App Router conventions

- Server Components by default.
- Use client components only where interaction requires them.
- Keep route files thin.
- Put domain logic in feature/service modules.
- Never perform authoritative game writes in UI components.
- Use loading, error, and not-found route states.
- Protect authenticated and admin routes on the server.
- Validate all external input.

## Mission renderer

A central renderer maps a published step type to a reusable challenge component. Adding content that uses an existing step type should require database content, not a new route.

## Supabase usage

### Browser client

Uses only the public URL, anonymous key, and authenticated session. It never receives the service-role key.

### Server client

Uses secure cookies and authenticated context. Use service-role access only in tightly controlled server-only modules when an intentional RLS bypass is necessary.

### Migrations

- all schema and policy changes are migrations;
- no manual production changes;
- seed data is separate where practical;
- generated database types are updated after approved schema changes.

## Transaction and idempotency strategy

Mission submission will eventually use one transactional operation to verify access, check an idempotency key, record the attempt, apply metric changes, award rewards, check unlocks, update progress, and record audit events.

Duplicate requests must not create duplicate consequences or rewards.

## Content security

Client-visible payloads must not include correct-answer flags, protected validation logic, reward internals, unpublished content, or administrative notes.

## Environments

- Local
- Supabase development
- Preview
- Production

No secrets are committed. Public and server-only environment values are validated separately.

## Testing strategy

### Unit

Calculations, validation, reward rules, formatting, and component behaviour.

### Integration

Server actions, route handlers, database functions, RLS, idempotency, mission access, and transactional writes.

### End-to-end

Authentication, protected routes, first mission flow, persistence after refresh, locked-content protection, admin boundaries, and desktop/mobile smoke tests.

## Security rules

- RLS on all user-owned tables;
- deny by default;
- explicit admin roles;
- server-side mission access checks;
- idempotent reward application;
- rate limits on submissions and AI routes;
- validated JSON mission structures;
- no client-supplied XP, score, reward, or metric deltas;
- service-role isolation;
- audit logs for high-value actions.

## Architecture-change rule

A material change to the stack, module boundaries, data model, server-authority model, security strategy, or delivery approach must be proposed and recorded in `docs/10_DECISION_LOG.md` before approval.
