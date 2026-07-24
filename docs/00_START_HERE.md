# 00 — Start Here: Pitchcrafts Gamify Guide

Welcome to **Pitchcrafts Gamify**. This repository houses the gamified startup-learning application where users manage a simulated startup, tackle realistic business situations, experience server-calculated consequences, and level up their founder skills.

## Official Product Facts

- **Product Name:** Pitchcrafts Gamify (Never use "Founder Quest" as product branding).
- **Repository:** `affanfarrukh/pitchcrafts-gamify`
- **Default Branch:** `main`
- **Product Owner:** Affan Farrukh
- **Product Manager:** ChatGPT
- **Developer:** Antigravity

## Core Architecture Rules

1. **Database-Driven Content:** Mission scenarios, options, correct answers, and feedback are server-driven.
2. **Server-Authoritative Progression:** XP, coins, startup metrics, and unlock permissions are applied only by trusted server logic.
3. **Protected Correct Answers:** Correct option keys are never sent to the browser prior to submission.
4. **Supabase RLS:** Deny-by-default Row Level Security on all user data.
5. **Separated Clients:** Server and browser Supabase client factories are separated; service-role keys must remain server-only.

## Source-of-Truth Hierarchy & Conflict Resolution

1. **Committed Repository Files:** The latest committed repository code and documentation in `main` represent the ultimate source of truth.
2. **Handoff & Context Files:** `docs/09_CURRENT_STATE.md`, `docs/13_NEW_CHAT_HANDOFF.md`, and `docs/PROJECT_CONTEXT.json` define current status.
3. **Decision Log:** Any contradiction between proposed work and prior decisions must be resolved by inspecting `docs/10_DECISION_LOG.md`. Silently overwriting approved decisions is forbidden.

## Mandatory New-Chat Startup Procedure

Before starting any task, the AI developer must read:

1. `README.md`
2. `docs/00_START_HERE.md`
3. `docs/09_CURRENT_STATE.md`
4. `docs/13_NEW_CHAT_HANDOFF.md`
5. `docs/PROJECT_MANIFEST.json`
6. `docs/PROJECT_CONTEXT.json`
7. Task-specific specification file in `docs/tasks/`

## Mandatory Post-Task Update Protocol

After completing any task, the developer MUST update:

- `docs/09_CURRENT_STATE.md`
- `docs/10_DECISION_LOG.md` (if scope/architecture/UX changed)
- `docs/11_CHANGELOG.md`
- `docs/12_QUALITY_AND_RELEASE_CHECKLIST.md`
- `docs/13_NEW_CHAT_HANDOFF.md`
- `docs/PROJECT_MANIFEST.json`
- `docs/PROJECT_CONTEXT.json`
