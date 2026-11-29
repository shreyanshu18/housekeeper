import { createHash } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

export const REPEAT_VALUES = ["none", "daily", "weekly", "monthly"] as const;
export type Repeat = (typeof REPEAT_VALUES)[number];

/** A task as it travels over the wire. Times are epoch milliseconds. */
export interface SyncTask {
  readonly id: string;
  readonly title: string;
  readonly owner: string | null;
  readonly dueAt: number | null;
  readonly doneAt: number | null;
  readonly updatedAt: number;
  readonly deletedAt: number | null;
  readonly repeat: Repeat;
}

export interface StoredTask extends SyncTask {
  /** Server-assigned change number, used as the pull cursor. */
  readonly rev: number;
}

export interface PullPage {
  readonly tasks: readonly StoredTask[];
  readonly rev: number;
  readonly hasMore: boolean;
}

export interface Account {
  readonly passwordHash: string;
  readonly householdId: string;
}

/** Keys are stored only as hashes, so a leaked database does not reveal usable keys. */
export function hashKey(key: string): string {
  return createHash("sha256").update(key).digest("hex");
}

/**
 * Persistence for the sync server. Everything lives in one SQLite file:
 * households (a family's task space), access keys (one per signed-in device),
 * accounts (username and password) and tasks.
 */
export class SyncStore {
  private readonly db: DatabaseSync;

  constructor(path: string) {
    this.db = new DatabaseSync(path);
    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS households (
        id         TEXT PRIMARY KEY NOT NULL,
        created_at INTEGER NOT NULL,
        next_rev   INTEGER NOT NULL DEFAULT 1
      );
      CREATE TABLE IF NOT EXISTS access_keys (
        key_hash     TEXT PRIMARY KEY NOT NULL,
        household_id TEXT NOT NULL REFERENCES households(id),
        created_at   INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS accounts (
        username      TEXT PRIMARY KEY NOT NULL,
        password_hash TEXT NOT NULL,
        household_id  TEXT NOT NULL REFERENCES households(id),
        created_at    INTEGER NOT NULL
      );
      CREATE TABLE IF NOT EXISTS tasks (
        household_id TEXT NOT NULL REFERENCES households(id),
        id           TEXT NOT NULL,
        title        TEXT NOT NULL,
        owner        TEXT,
        due_at       INTEGER,
        done_at      INTEGER,
        updated_at   INTEGER NOT NULL,
        deleted_at   INTEGER,
        rev          INTEGER NOT NULL,
        PRIMARY KEY (household_id, id)
      );
      CREATE INDEX IF NOT EXISTS tasks_by_rev ON tasks (household_id, rev);
    `);
    // Databases created before repeats existed need the column added in place.
    const columns = this.db.prepare(`PRAGMA table_info(tasks)`).all() as Array<{ name: string }>;
    if (!columns.some((column) => column.name === "repeat")) {
      this.db.exec(`ALTER TABLE tasks ADD COLUMN repeat TEXT NOT NULL DEFAULT 'none'`);
    }
  }

  /** Creates a household and its first access key in one transaction. */
  createHousehold(householdId: string, keyHash: string, now: number): void {
    this.transaction(() => {
      this.db
        .prepare(`INSERT INTO households (id, created_at) VALUES (?, ?)`)
        .run(householdId, now);
      this.db
        .prepare(`INSERT INTO access_keys (key_hash, household_id, created_at) VALUES (?, ?, ?)`)
        .run(keyHash, householdId, now);
    });
  }

  /** Returns the household a key belongs to, or null for an unknown or revoked key. */
  householdForKey(keyHash: string): string | null {
    const row = this.db
      .prepare(`SELECT household_id FROM access_keys WHERE key_hash = ?`)
      .get(keyHash) as { household_id: string } | undefined;
    return row?.household_id ?? null;
  }

  addAccessKey(keyHash: string, householdId: string, now: number): void {
    this.db
      .prepare(`INSERT INTO access_keys (key_hash, household_id, created_at) VALUES (?, ?, ?)`)
      .run(keyHash, householdId, now);
  }

  revokeAccessKey(keyHash: string): void {
    this.db.prepare(`DELETE FROM access_keys WHERE key_hash = ?`).run(keyHash);
  }

  /** The username that owns a household, if it has an account. */
  accountNameForHousehold(householdId: string): string | null {
    const row = this.db
      .prepare(`SELECT username FROM accounts WHERE household_id = ?`)
      .get(householdId) as { username: string } | undefined;
    return row?.username ?? null;
  }

  /** Removes an account and everything it owns: its tasks, sign-in keys and household. */
  deleteAccount(username: string, householdId: string): void {
    this.transaction(() => {
      this.db.prepare(`DELETE FROM tasks WHERE household_id = ?`).run(householdId);
      this.db.prepare(`DELETE FROM access_keys WHERE household_id = ?`).run(householdId);
      this.db.prepare(`DELETE FROM accounts WHERE username = ?`).run(username);
      this.db.prepare(`DELETE FROM households WHERE id = ?`).run(householdId);
    });
  }

  findAccount(username: string): Account | null {
    const row = this.db
      .prepare(`SELECT password_hash, household_id FROM accounts WHERE username = ?`)
      .get(username) as { password_hash: string; household_id: string } | undefined;
    return row ? { passwordHash: row.password_hash, householdId: row.household_id } : null;
  }

  /** Creates an account bound to a household, unless the username is taken. */
  createAccount(username: string, passwordHash: string, householdId: string, now: number): boolean {
    if (this.findAccount(username) !== null) {
      return false;
    }
    this.db
      .prepare(`INSERT INTO accounts (username, password_hash, household_id, created_at) VALUES (?, ?, ?, ?)`)
      .run(username, passwordHash, householdId, now);
    return true;
  }

  /**
   * Applies a batch of task writes. A write is accepted when its updatedAt is at
   * least as new as the stored one (last write wins). Returns the number accepted.
   */
  pushTasks(householdId: string, tasks: readonly SyncTask[]): number {
    const findStored = this.db.prepare(
      `SELECT updated_at FROM tasks WHERE household_id = ? AND id = ?`,
    );
    const bumpRev = this.db.prepare(
      `UPDATE households SET next_rev = next_rev + 1 WHERE id = ?`,
    );
    const readRev = this.db.prepare(`SELECT next_rev FROM households WHERE id = ?`);
    const upsert = this.db.prepare(
      `INSERT INTO tasks (household_id, id, title, owner, due_at, done_at, updated_at, deleted_at, repeat, rev)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (household_id, id) DO UPDATE SET
         title = excluded.title,
         owner = excluded.owner,
         due_at = excluded.due_at,
         done_at = excluded.done_at,
         updated_at = excluded.updated_at,
         deleted_at = excluded.deleted_at,
         repeat = excluded.repeat,
         rev = excluded.rev`,
    );

    let accepted = 0;
    this.transaction(() => {
      for (const task of tasks) {
        const stored = findStored.get(householdId, task.id) as { updated_at: number } | undefined;
        if (stored !== undefined && task.updatedAt < stored.updated_at) {
          continue;
        }
        bumpRev.run(householdId);
        const { next_rev: rev } = readRev.get(householdId) as { next_rev: number };
        upsert.run(
          householdId,
          task.id,
          task.title,
          task.owner,
          task.dueAt,
          task.doneAt,
          task.updatedAt,
          task.deletedAt,
          task.repeat,
          rev,
        );
        accepted += 1;
      }
    });
    return accepted;
  }

  /** Returns up to `limit` tasks changed after the cursor `since`, oldest change first. */
  pullTasks(householdId: string, since: number, limit: number): PullPage {
    const rows = this.db
      .prepare(
        `SELECT id, title, owner, due_at, done_at, updated_at, deleted_at, repeat, rev
           FROM tasks
          WHERE household_id = ? AND rev > ?
          ORDER BY rev
          LIMIT ?`,
      )
      .all(householdId, since, limit + 1) as unknown as Array<{
      id: string;
      title: string;
      owner: string | null;
      due_at: number | null;
      done_at: number | null;
      updated_at: number;
      deleted_at: number | null;
      repeat: Repeat;
      rev: number;
    }>;

    const hasMore = rows.length > limit;
    const page = hasMore ? rows.slice(0, limit) : rows;
    const tasks: StoredTask[] = page.map((row) => ({
      id: row.id,
      title: row.title,
      owner: row.owner,
      dueAt: row.due_at,
      doneAt: row.done_at,
      updatedAt: row.updated_at,
      deletedAt: row.deleted_at,
      repeat: row.repeat,
      rev: row.rev,
    }));
    const rev = tasks.length > 0 ? tasks[tasks.length - 1].rev : since;
    return { tasks, rev, hasMore };
  }

  close(): void {
    this.db.close();
  }

  private transaction(work: () => void): void {
    this.db.exec("BEGIN IMMEDIATE");
    try {
      work();
      this.db.exec("COMMIT");
    } catch (cause) {
      this.db.exec("ROLLBACK");
      throw cause;
    }
  }
}
