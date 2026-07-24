# 06 — Game Engine Specification

## Execution Flow

1. User selects an unlocked mission step in `/app/play`.
2. Step situation and options are rendered from server-provided step configuration.
3. User selects/submits their choice.
4. Server endpoint validates the submission against protected secret correct answers.
5. Server executes transactional updates to:
   - `user_startups` (delting/adding cash, burn, morale, runway, product quality)
   - `user_progress` (awarding XP, coins, leveling up, updating streaks)
   - `mission_attempts` (recording completion state, ensuring idempotency)
6. Server responds with consequence explanation, metric deltas, and rewards earned.
7. Client UI displays consequence feedback and updates local UI view.
