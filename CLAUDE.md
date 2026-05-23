# Workout App — Project Guide for Claude

## What this project is
A personal mobile workout logging app, built from scratch by a zero-experience developer as both a useful tool and a learning journey. The goal is to log exercises, sets, reps, weight, and subjective feel, then view progress stats to guide training decisions.

## Builder context
- Zero prior experience in app development
- Explain every technology and concept as you go — treat this as learning-while-building
- Avoid jargon without explanation

## Current status
**Phase 1 — in progress.** Navigation, Log screen (with SQLite persistence), and History screen (with accordion expand) all working. Next: Today screen and Progress screen.

## Phased roadmap (summary)
| Phase | Focus |
|---|---|
| 1 | React Native + Expo mobile app with local SQLite storage |
| 2 | Backend API + Supabase (database + auth) |
| 3 | Deploy backend to GCP VM |
| 4 | Observability (GCP Cloud Logging + Monitoring) |
| 5 | Agentic feature using Claude API |

## Agreed tech stack
- **Frontend:** React Native + Expo (TypeScript)
- **v1 Database:** SQLite on-device via Expo
- **v2 Backend/DB:** Supabase
- **Cloud:** Google Cloud Platform — VM (intentionally hands-on, not managed service)
- **AI:** Claude API (Phase 5)

## Key decisions made
- Single user for v1; multi-user with billing is a future consideration
- Workouts are ad-hoc (no structured programs) — energy fluctuates day to day
- Must support both cardio (duration/distance) and strength/hypertrophy (sets, reps, weight)
- Priority stats: weight progression per exercise, volume per exercise
- Secondary stats (volume per muscle group, 1RM): deferred to future multi-user scope

## Docs
- [docs/ideation.md](docs/ideation.md) — full idea, scope, stack rationale, and phased roadmap
- [docs/phase1.md](docs/phase1.md) — Phase 1 detailed plan: screens, data model, behaviour decisions
- [docs/learnings.md](docs/learnings.md) — running log of concepts and technology explained during the build
