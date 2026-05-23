# Phase 1 — Mobile App (Local)

## Goal
Build a working React Native + Expo mobile app that logs workouts locally on-device using SQLite. No backend, no accounts, no internet required.

## Tech Stack
- **Language:** TypeScript
- **Framework:** React Native + Expo
- **Database:** SQLite (on-device, via Expo's built-in SQLite library)

## Screens

### Navigation Structure
Bottom tab navigation with 4 tabs:

```
├── Today       — snapshot of today's session; Start Workout button
├── Log         — active workout: add exercises, log sets in real time
├── History     — list of past sessions grouped by date
└── Progress    — pick an exercise, see weight/volume chart over time
```

### Supporting Screens
- **Exercise Picker** — triggered from Log; search/type an exercise name with autocomplete from past exercises
- **Session Detail** — tap a past session in History to view all exercises and sets logged

---

## Data Model (SQLite)

### `exercises`
Stores exercises the user has logged before. User-generated — no pre-loaded list.

| Field | Type | Notes |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| name | TEXT | Exercise name (e.g. "Bench Press", "Jog") |
| type | TEXT | `strength` or `cardio` |
| muscle_group | TEXT | Optional (e.g. "chest", "legs") |
| created_at | TEXT | ISO timestamp |

### `sessions`
One row per workout day/session.

| Field | Type | Notes |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| date | TEXT | ISO date (e.g. "2026-05-16") |
| notes | TEXT | Optional session notes |
| created_at | TEXT | ISO timestamp |

### `logs`
One row per set (strength) or per cardio entry. Both types share this table.

| Field | Type | Notes |
|---|---|---|
| id | INTEGER | Primary key, auto-increment |
| session_id | INTEGER | Foreign key → sessions.id |
| exercise_id | INTEGER | Foreign key → exercises.id |
| set_number | INTEGER | Set order within the exercise (strength) |
| reps | INTEGER | Rep count or jump count (strength / rope skipping) |
| weight | REAL | Weight in kg (strength) |
| duration_min | REAL | Duration in minutes (cardio) |
| distance | REAL | Distance value (cardio) |
| distance_unit | TEXT | `km`, `m`, or `miles` (cardio) |
| feel | TEXT | `easy`, `moderate`, or `hard` |
| created_at | TEXT | ISO timestamp |

**Strength set:** set_number, reps, weight, feel populated; duration/distance null
**Cardio entry:** duration_min, distance, distance_unit, feel populated; set_number/reps/weight null

### Feel Rating Reference
| Value | Label | Meaning |
|---|---|---|
| `easy` | Easy | Form intact, feels strong |
| `moderate` | Moderate | Struggling a bit, still completing the set |
| `hard` | Hard | Cannot complete set |

Feel is recorded **per set**, so intensity can vary across sets within the same exercise.

---

## Exercise Input Behaviour
- User types an exercise name in the Exercise Picker
- App queries the `exercises` table and shows a dropdown of matching past exercises
- If the user types something new and confirms, it is saved to `exercises` automatically
- muscle_group is optional — user can leave it blank

---

## UX Improvements (post-core build)
- History screen: multiple sessions on the same date need better differentiation (e.g. show session time or session number alongside the date)

## Deferred Within Phase 1 (post-SQLite)
- **Edit a set on the Log screen** — inline editing for immediate corrections (e.g. wrong reps or weight just logged); requires database IDs first
- **Edit a set on the History screen** — for correcting past sessions after the fact
- **Delete a logged set** — available on both Log and History screens

## Deferred to Later Phases
- Machine-specific cardio metrics (stroke rate, cadence RPM, calories) — Phase 2+
- User accounts and cloud sync — Phase 2
- AI workout suggestions — Phase 5
- Multi-user and billing — Phase 2+
- Structured program builder — Phase 2+
- Volume per muscle group and 1RM tracking — Phase 2+
