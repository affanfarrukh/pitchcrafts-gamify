# Pitchcrafts Gamify

> Gamified startup-learning application built with Next.js App Router, TypeScript, Tailwind CSS, and Supabase.

---

## Technical Stack
- **Framework:** Next.js 14 App Router
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS with custom cartoon-gamified design system tokens
- **Font Stack:** Inter / System Font Stack via `--font-inter` CSS token in `globals.css`
- **Database & Auth Abstraction:** Supabase (`@supabase/ssr`) with central environment validation (`src/config/env.ts`) rejecting template credentials
- **Testing:** Vitest + React Testing Library (23 unit & integration tests) and Playwright (14 cross-browser e2e smoke tests with zero horizontal overflow checks)
- **CI/CD:** GitHub Actions pipeline (`.github/workflows/ci.yml`) running lint, typecheck, Vitest, Linux Playwright e2e, and build

---

## Repository Structure & Default Branch
- **Default Branch:** `main`
- **Active Task Branch:** `chore/task-001-project-foundation`
- **Pull Request:** [#1](https://github.com/affanfarrukh/pitchcrafts-gamify/pull/1) (`chore/task-001-project-foundation` -> `main`)

---

## Getting Started

### 1. Prerequisites
- Node.js 18.x or later
- npm 9.x or later

### 2. Installation
```bash
git clone https://github.com/affanfarrukh/pitchcrafts-gamify.git
cd pitchcrafts-gamify
npm install
```

### 3. Environment Setup
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Default `.env.example` content:
```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```
*Note: Pitchcrafts Gamify runs cleanly in unconfigured foundation mode when environment variables are empty or contain template strings.*

### 4. Local Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## Test & Build Verification Commands

```bash
# Code formatting check
npm run format:check

# ESLint check
npm run lint

# TypeScript strict type check
npm run typecheck

# Vitest unit & integration tests
npm run test

# Playwright e2e cross-browser smoke tests
npm run test:e2e

# Production build
npm run build
```

---

## Product Branding Rule
Official Product Name: **Pitchcrafts Gamify**  
*Never use "Founder Quest" as product branding in code, documentation, metadata, tests, or UI.*
