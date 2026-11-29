import type { SQLiteDatabase } from "expo-sqlite";
import type { WireTask, WireTaskWithRev } from "../sync/protocol";

interface TaskRow {
  id: string;
  title: string;
  owner: string | null;
  due_at: number | null;
  done_at: number | null;
  updated_at: number;
  deleted_at: number | null;
}

const CURSOR_KEY = "pull_cursor";
const CLOCK_FLOOR_KEY = "clock_floor";

async function readClockFloor(db: SQLiteDatabase): Promise<number> {
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM sync_state WHERE key = ?`,
    CLOCK_FLOOR_KEY,
  );
  const floor = row ? Number(row.value) : 0;
  return Number.isSafeInteger(floor) && floor >= 0 ? floor : 0;
}

async function raiseClockFloor(db: SQLiteDatabase, value: number): Promise<void> {
  const floor = await readClockFloor(db);
  if (value <= floor) {
    return;
  }
  await db.runAsync(
    `INSERT INTO sync_state (key, value) VALUES (?, ?)
     ON CONFLICT (key) DO UPDATE SET value = excluded.value`,
    CLOCK_FLOOR_KEY,
    String(value),
  );
}

/**
 * Timestamp for a local write. It is never earlier than the newest timestamp this
 * phone has seen from the server, so a phone with a slow clock cannot have its
 * edits silently rejected by last-write-wins.
 */
export async function nextTimestamp(db: SQLiteDatabase): Promise<number> {
  const floor = await readClockFloor(db);
  const timestamp = Math.max(Date.now(), floor + 1);
  await raiseClockFloor(db, timestamp);
  return timestamp;
}

function toWire(row: TaskRow): WireTask {
  return {
    id: row.id,
    title: row.title,
    owner: row.owner,
    dueAt: row.due_at,
    doneAt: row.done_at,
    updatedAt: row.updated_at,
    deletedAt: row.deleted_at,
  };
}

/** Local changes that have not been pushed yet, including deletions. */
export async function getDirtyTasks(db: SQLiteDatabase, limit: number): Promise<WireTask[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `SELECT id, title, owner, due_at, done_at, updated_at, deleted_at
       FROM tasks
      WHERE dirty = 1
      ORDER BY updated_at
      LIMIT ?`,
    limit,
  );
  return rows.map(toWire);
}

/**
 * Marks a task clean only if it has not changed since it was pushed, so an edit
 * made while the push was in flight stays dirty and goes out on the next sync.
 */
export async function markPushed(db: SQLiteDatabase, task: WireTask): Promise<void> {
  await db.runAsync(
    `UPDATE tasks SET dirty = 0 WHERE id = ? AND updated_at = ?`,
    task.id,
    task.updatedAt,
  );
}

/** Applies server state. Local rows with unpushed changes are left alone. */
export async function applyRemoteTasks(
  db: SQLiteDatabase,
  tasks: readonly WireTaskWithRev[],
): Promise<void> {
  if (tasks.length === 0) {
    return;
  }
  const newest = tasks.reduce((max, task) => Math.max(max, task.updatedAt), 0);
  await db.withTransactionAsync(async () => {
    await raiseClockFloor(db, newest);
    for (const task of tasks) {
      await db.runAsync(
        `INSERT INTO tasks (id, title, owner, due_at, done_at, created_at, updated_at, deleted_at, dirty)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)
         ON CONFLICT (id) DO UPDATE SET
           title = excluded.title,
           owner = excluded.owner,
           due_at = excluded.due_at,
           done_at = excluded.done_at,
           updated_at = excluded.updated_at,
           deleted_at = excluded.deleted_at,
           dirty = 0
         WHERE tasks.dirty = 0`,
        task.id,
        task.title,
        task.owner,
        task.dueAt,
        task.doneAt,
        task.updatedAt,
        task.updatedAt,
        task.deletedAt,
      );
    }
  });
}

export async function getPullCursor(db: SQLiteDatabase): Promise<number> {
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM sync_state WHERE key = ?`,
    CURSOR_KEY,
  );
  const cursor = row ? Number(row.value) : 0;
  return Number.isSafeInteger(cursor) && cursor >= 0 ? cursor : 0;
}

export async function setPullCursor(db: SQLiteDatabase, cursor: number): Promise<void> {
  await db.runAsync(
    `INSERT INTO sync_state (key, value) VALUES (?, ?)
     ON CONFLICT (key) DO UPDATE SET value = excluded.value`,
    CURSOR_KEY,
    String(cursor),
  );
}

/** Called when joining a family space: start pulling from scratch and upload everything local. */
export async function prepareForNewFamily(db: SQLiteDatabase): Promise<void> {
  await db.withTransactionAsync(async () => {
    await db.runAsync(`DELETE FROM sync_state WHERE key = ?`, CURSOR_KEY);
    await db.runAsync(`UPDATE tasks SET dirty = 1`);
  });
}

/** Called when leaving a family space: stop syncing but keep the tasks on this phone. */
export async function detachFromFamily(db: SQLiteDatabase): Promise<void> {
  await db.runAsync(`DELETE FROM sync_state WHERE key = ?`, CURSOR_KEY);
}
