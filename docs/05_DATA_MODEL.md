# 05 — Data Model (Planned Architecture Baseline)

## Schema Overview (Planned)

### User & Authentication

- `profiles`: `id` (references `auth.users`), `username`, `display_name`, `avatar_url`, `created_at`
- `user_progress`: `user_id`, `founder_xp`, `founder_level`, `founder_coins`, `current_world_id`, `created_at`, `updated_at`

### Startup Simulation State

- `user_startups`: `id`, `user_id`, `startup_name`, `bank_cash`, `monthly_revenue`, `monthly_expenses`, `monthly_burn`, `runway_months`, `paying_customers`, `team_morale`, `product_quality`, `customer_satisfaction`, `market_validation`, `founder_energy`

### Game & Mission Engine

- `worlds`: `id`, `name`, `description`, `sequence_order`, `prerequisite_world_id`
- `missions`: `id`, `world_id`, `title`, `description`, `sequence_order`, `xp_reward`, `coin_reward`, `is_boss_mission`
- `mission_steps`: `id`, `mission_id`, `step_type`, `situation_text`, `sequence_order`, `config_json`
- `mission_attempts`: `id`, `user_id`, `mission_id`, `status`, `started_at`, `completed_at`

> [!NOTE]
> For Task 001, database tables and migrations are planned and documented, but not deployed to Supabase.
