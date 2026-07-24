# 00 — Start Here: Pitchcrafts Gamify Guide

Welcome to **Pitchcrafts Gamify**. This repository houses the gamified startup-learning application where users manage a simulated startup, tackle realistic business situations, experience server-calculated consequences, and level up their founder skills.

## Official Product Facts

- **Product Name:** Pitchcrafts Gamify (Never use "Founder Quest" as branding).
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

## Reading Order for Developers

1. `README.md`
2. `docs/00_START_HERE.md`
3. `docs/09_CURRENT_STATE.md`
4. `docs/13_NEW_CHAT_HANDOFF.md`
5. `docs/PROJECT_MANIFEST.json`
6. `docs/PROJECT_CONTEXT.json`
7. Task-specific specification in `docs/tasks/`
