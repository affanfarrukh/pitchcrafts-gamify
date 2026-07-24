# Product Requirements

## Document status

- **Product:** Pitchcrafts Gamify
- **Status:** Approved MVP baseline
- **Implementation status:** Planned, not implemented
- **Repository:** `affanfarrukh/pitchcrafts-gamify`
- **Last reviewed:** 2026-07-24

This document defines intended behaviour. It does not indicate that a feature is complete. Completion must be verified through repository code, migrations, security policies, tests, and current-state documentation.

## Product summary

Pitchcrafts Gamify is a gamified startup-learning application where users learn by running a fictional startup.

Core loop:

`Situation → Action → Consequence → Explanation → Reward → Progression`

The product must not become a traditional course library.

## MVP scope

The planned first release contains:

- one fictional startup;
- six learning worlds;
- approximately 25 startup concepts;
- approximately 30 missions;
- six boss missions;
- 10 founder levels;
- a reusable mission and challenge engine;
- persistent progress;
- server-authoritative consequences and rewards;
- an administrative content-management foundation.

## Target users

- students;
- aspiring entrepreneurs;
- first-time founders;
- early-stage founders who need structured startup fundamentals.

Users should not need prior business education.

## Fictional startup

Initial simulation:

> A SaaS product that helps small Indian businesses manage employee attendance.

Changing this startup is a product-scope decision and must be recorded in `docs/10_DECISION_LOG.md`.

## Initial startup state

- Cash: ₹10,00,000
- Monthly revenue: ₹0
- Monthly expenses: ₹1,00,000
- Monthly burn: ₹1,00,000
- Runway: 10 months
- Customers: 0
- Team morale: 70
- Product quality: 10
- Customer satisfaction: 0
- Market validation: 0
- Founder energy: 100

All authoritative changes must be applied by trusted server-side logic.

## Learning worlds

1. Problem Lab
2. Customer Street
3. Market Arena
4. Money Room
5. MVP Forge
6. Sales Street

Each world contains regular missions, concept practice, consequences, and a boss mission.

## Primary user journey

1. User visits the landing page.
2. User creates an account.
3. User completes onboarding.
4. User receives the starter fictional startup.
5. User sees the dashboard and first available mission.
6. User enters the current world.
7. User completes mission steps.
8. The server verifies access and validates answers.
9. Consequences update startup state transactionally.
10. The user sees an explanation and metric changes.
11. The server awards approved XP, coins, and skill progress.
12. Progress persists.
13. Missions and worlds unlock only when requirements are met.

## Core features

### Authentication

- email/password sign-up;
- login and logout;
- password reset;
- protected routes;
- secure session handling.

### User profile

- display name;
- username;
- cartoon avatar;
- founder level;
- XP;
- founder coins;
- streaks;
- skill levels.

### Startup dashboard

- current mission;
- world progress;
- startup metrics;
- alerts;
- recent decisions;
- XP progress;
- badges;
- next milestone.

### Startup map

- six worlds;
- locked, available, active, and completed states;
- world progress;
- boss status;
- server-enforced access rules.

### Mission system

Planned reusable step types:

- story;
- multiple choice;
- categorisation;
- calculation;
- resource allocation;
- feature prioritisation;
- branching conversation;
- business decision;
- evidence analysis;
- concept explanation;
- mission summary.

Mission content must be database-driven rather than hard-coded into page components.

### Consequences

Actions may change cash, revenue, expenses, burn, runway, customers, morale, product quality, customer satisfaction, market validation, and founder energy.

The result must explain what changed, why it changed, and what startup concept it demonstrates.

### Progression

- XP;
- levels;
- coins;
- skills;
- badges;
- mission locks;
- world locks;
- boss missions;
- streaks.

Rewards and unlocks must be server-authoritative and idempotent.

### Admin content management

Planned capabilities:

- create/edit worlds and concepts;
- create missions;
- add/reorder steps;
- configure validation, consequences, and rewards;
- preview;
- publish/unpublish;
- version mission content;
- audit administrative changes.

Admin implementation follows the first playable vertical slice.

## Security requirements

- RLS on all user-owned tables;
- deny-by-default access;
- users cannot access another user’s startup or attempts;
- non-admins cannot edit published content;
- correct answers are not exposed before submission;
- mission access is checked server-side;
- reward claims are idempotent;
- multi-table game updates are transactional;
- service-role credentials remain server-only;
- high-value actions are auditable;
- submission endpoints are rate-limited where appropriate.

## Accessibility and responsive requirements

- desktop, tablet, and mobile support;
- keyboard navigation;
- visible focus;
- adequate contrast;
- information not communicated by colour alone;
- reduced-motion support;
- non-drag alternatives for drag-and-drop challenges.

## Planned analytics events

- `signup_completed`
- `startup_created`
- `mission_started`
- `mission_step_submitted`
- `mission_completed`
- `world_unlocked`
- `badge_unlocked`
- `streak_updated`

## MVP acceptance criteria

The MVP is complete only when:

- a user can sign up and start the game;
- the first mission is immediately available after valid onboarding;
- locked content cannot be opened or submitted;
- progress persists after refresh;
- rewards cannot be claimed twice;
- metrics update correctly and transactionally;
- wrong answers provide educational feedback;
- boss and world unlocks follow prerequisites;
- users cannot access another user’s data;
- non-admins cannot modify game content;
- correct answers are protected;
- core flows work at desktop and mobile widths;
- critical flows have automated tests;
- documentation accurately reflects implementation.

## Out of scope for the initial MVP

Unless later approved:

- multiplayer startup battles;
- open user chat;
- live mentor marketplace;
- user-generated missions;
- real-money currency;
- heavy 3D worlds;
- native mobile apps;
- multiple countries or languages;
- AI-generated curriculum without human review;
- build-my-own-startup mode.
