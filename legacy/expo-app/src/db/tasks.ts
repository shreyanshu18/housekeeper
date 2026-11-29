import type { SQLiteDatabase } from "expo-sqlite";
import type { NewTask, Task } from "../domain/task";
import { nextTimestamp } from "./sync";

interface TaskRow {
  id: string;
  title: string;
  owner: string | null;
  due_at: number | null;
  done_at: number | null;
  created_at: number;
}

const SELECT_COLUMNS = `id, title, owner, due_at, done_at, created_at`;

function fromRow(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    owner: row.owner,
    dueAt: row.due_at,
    doneAt: row.done_at,
    createdAt: row.created_at,
  };
}

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Open tasks first (soonest due first), then done tasks (most recently done first).
 * Deleted tasks are never returned.
 */
export async function listTasks(db: SQLiteDatabase): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `SELECT ${SELECT_COLUMNS}
       FROM tasks
      WHERE deleted_at IS NULL
      ORDER BY (done_at IS NOT NULL),
               (due_at IS NULL), due_at,
               done_at DESC,
               created_at`,
  );
  return rows.map(fromRow);
}

export async function getTask(db: SQLiteDatabase, id: string): Promise<Task | null> {
  const row = await db.getFirstAsync<TaskRow>(
    `SELECT ${SELECT_COLUMNS} FROM tasks WHERE id = ? AND deleted_at IS NULL`,
    id,
  );
  return row ? fromRow(row) : null;
}

export async function insertTask(db: SQLiteDatabase, input: NewTask, at?: number): Promise<Task> {
  const now = at ?? (await nextTimestamp(db));
  const task: Task = {
    id: newId(),
    title: input.title,
    owner: input.owner,
    dueAt: input.dueAt,
    doneAt: null,
    createdAt: now,
  };
  await db.runAsync(
    `INSERT INTO tasks (id, title, owner, due_at, done_at, created_at, updated_at, deleted_at, dirty)
     VALUES (?, ?, ?, ?, NULL, ?, ?, NULL, 1)`,
    task.id,
    task.title,
    task.owner,
    task.dueAt,
    task.createdAt,
    now,
  );
  return task;
}

export async function setTaskDone(
  db: SQLiteDatabase,
  id: string,
  done: boolean,
  at?: number,
): Promise<void> {
  const now = at ?? (await nextTimestamp(db));
  await db.runAsync(
    `UPDATE tasks SET done_at = ?, updated_at = ?, dirty = 1 WHERE id = ? AND deleted_at IS NULL`,
    done ? now : null,
    now,
    id,
  );
}

/** Deletes are soft, so the removal can sync to other family phones. */
export async function deleteTask(db: SQLiteDatabase, id: string, at?: number): Promise<void> {
  const now = at ?? (await nextTimestamp(db));
  await db.runAsync(
    `UPDATE tasks SET deleted_at = ?, updated_at = ?, dirty = 1 WHERE id = ? AND deleted_at IS NULL`,
    now,
    now,
    id,
  );
}

/** Owner names already used on tasks, so the parser can recognise them. */
export async function listKnownOwners(db: SQLiteDatabase): Promise<string[]> {
  const rows = await db.getAllAsync<{ owner: string }>(
    `SELECT DISTINCT owner FROM tasks
      WHERE owner IS NOT NULL AND owner <> '' AND deleted_at IS NULL
      ORDER BY owner`,
  );
  return rows.map((row) => row.owner);
}
