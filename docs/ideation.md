## Idea
A personal mobile app to log workouts conveniently across different days and sessions. Supports logging exercise, sets, reps, and subjective feel (RPE-style rating). Provides statistical views of progress per exercise to help decide when to increase intensity.

## Builder Experience Level
Completely new to app development. Every technology and concept should be explained as we build, to support learning along the way.

## Scope

### v1 — Personal Use
- Single user (just for me)
- Ad-hoc workout logging (no structured programs — energy fluctuates day to day)
- Support both cardio (warm-up jog: duration/distance) and strength/hypertrophy (sets, reps, weight)
- Log per exercise: exercise name, sets, reps, weight, and how I feel
- Key stats: weight progression per exercise, volume per exercise

### Future (v2+)
- Multi-user support with billing
- Volume over time per muscle group
- 1RM progression tracking
- Structured program builder

## Tech Stack Decision

| Layer | Technology | Why |
|---|---|---|
| Frontend | React Native + Expo | Single codebase for iOS + Android; uses JavaScript; Expo removes painful native setup |
| Language | TypeScript | JavaScript with types; good habits for a beginner |
| v1 Database | SQLite (on-device) | Personal use only; works offline; zero running cost; built into Expo |
| v2 Backend | Supabase | Managed backend with database, auth, and API; free tier generous; supports billing |

## Learning Path
1. JavaScript basics → React basics → React Native + Expo → build the app
2. SQLite → store data locally on device
3. Supabase → add user accounts and cloud sync when going multi-user

## Phased Delivery Roadmap

### Phase 1 — Mobile App (Local)
- Build the React Native + Expo app
- Log workouts: exercise, sets, reps, weight, feel
- Basic stats: weight progression and volume per exercise
- Data stored locally on device with SQLite
- **What you learn:** Mobile development, UI, data modeling

### Phase 2 — Backend + Cloud Database
- Build a backend API server (handles data instead of local SQLite)
- Migrate to Supabase for database and user authentication
- Mobile app talks to the backend over the internet
- **What you learn:** Client-server architecture, REST APIs, databases

### Phase 3 — Deploy to GCP
- Host the backend on a Google Cloud Platform VM (not a managed service — intentionally hands-on)
- Learn real infrastructure: Linux, networking, environment setup, deployment pipelines
- **What you learn:** Cloud infrastructure, how real apps are deployed

### Phase 4 — Observability
- Add logging, metrics, and dashboards (GCP Cloud Logging + Cloud Monitoring)
- Know what your app is doing at all times: errors, usage patterns, performance
- **What you learn:** Observability practices used in production engineering

### Phase 5 — Agentic Feature
- Integrate Claude API to provide AI-driven workout suggestions based on logged history
- Learn how to enforce control over agentic behavior: guardrails, tool boundaries, output validation
- Example: "Based on your last 4 weeks, you're ready to increase bench press weight"
- **What you learn:** AI agent patterns, Claude API tool use, responsible agentic design