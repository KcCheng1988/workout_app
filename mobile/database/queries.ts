import { getDb } from './db';

export type Exercise = {
  id: number;
  name: string;
  type: string;
  muscle_group: string | null;
  created_at: string;
};

export type Session = {
  id: number;
  date: string;
  notes: string | null;
  created_at: string;
};

export type LogEntry = {
  id: number;
  session_id: number;
  exercise_id: number;
  set_number: number | null;
  reps: number | null;
  weight: number | null;
  duration_min: number | null;
  distance: number | null;
  distance_unit: string | null;
  feel: string;
  created_at: string;
};

export type LogWithExercise = LogEntry & {
  exerciseName: string;
};

export async function createSession(date: string): Promise<number> {
  const db = await getDb();
  const result = await db.runAsync(
    'INSERT INTO sessions (date, created_at) VALUES (?, ?)',
    date,
    new Date().toISOString()
  );
  return result.lastInsertRowId;
}

export async function getOrCreateExercise(name: string, type: string): Promise<number> {
  const db = await getDb();
  const existing = await db.getFirstAsync<{ id: number }>(
    'SELECT id FROM exercises WHERE name = ?',
    name
  );
  if (existing) return existing.id;
  const result = await db.runAsync(
    'INSERT INTO exercises (name, type, created_at) VALUES (?, ?, ?)',
    name,
    type,
    new Date().toISOString()
  );
  return result.lastInsertRowId;
}

export async function searchExercises(query: string): Promise<Exercise[]> {
  const db = await getDb();
  return db.getAllAsync<Exercise>(
    'SELECT * FROM exercises WHERE name LIKE ? ORDER BY name ASC',
    `%${query}%`
  );
}

export async function insertLog(
  sessionId: number,
  exerciseId: number,
  setNumber: number,
  reps: number,
  weight: number,
  feel: string
): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO logs (session_id, exercise_id, set_number, reps, weight, feel, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    sessionId,
    exerciseId,
    setNumber,
    reps,
    weight,
    feel,
    new Date().toISOString()
  );
}

export async function getSessions(): Promise<Session[]> {
  const db = await getDb();
  return db.getAllAsync<Session>(
    'SELECT * FROM sessions ORDER BY date DESC, created_at DESC'
  );
}

export async function getLogsBySession(sessionId: number): Promise<LogWithExercise[]> {
  const db = await getDb();
  return db.getAllAsync<LogWithExercise>(
    `SELECT logs.*, exercises.name as exerciseName
     FROM logs
     JOIN exercises ON logs.exercise_id = exercises.id
     WHERE logs.session_id = ?
     ORDER BY logs.id ASC`,
    sessionId
  );
}
