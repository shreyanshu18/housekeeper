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

export interface FamilyRule {
  readonly words: string;
  readonly owner: string;
  readonly at: number;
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
      CREATE TABLE IF NOT EXISTS family_invites (
        token        TEXT PRIMARY KEY NOT NULL,
        household_id TEXT NOT NULL REFERENCES households(id),
        invited_by   TEXT NOT NULL,
        created_at   INTEGER NOT NULL,
        expires_at   INTEGER NOT NULL,
        used_at      INTEGER
      );
      CREATE TABLE IF NOT EXISTS invites (
        token        TEXT PRIMARY KEY NOT NULL,
        household_id TEXT NOT NULL REFERENCES households(id),
        task_id      TEXT NOT NULL,
        recipient    TEXT NOT NULL,
        created_at   INTEGER NOT NULL,
        expires_at   INTEGER NOT NULL
      );
    `);
    // Databases created before repeats existed need the column added in place.
    const columns = this.db.prepare(`PRAGMA table_info(tasks)`).all() as Array<{ name: string }>;
    if (!columns.some((column) => column.name === "repeat")) {
      this.db.exec(`ALTER TABLE tasks ADD COLUMN repeat TEXT NOT NULL DEFAULT 'none'`);
    }
    // Keys remember which account they belong to, so one member can sign out without the others.
    const keyColumns = this.db.prepare(`PRAGMA table_info(access_keys)`).all() as Array<{ name: string }>;
    if (!keyColumns.some((column) => column.name === "account")) {
      this.db.exec(`ALTER TABLE access_keys ADD COLUMN account TEXT`);
    }
    // An invitation can name the person it is for, so joining sets who they are.
    const inviteColumns = this.db.prepare(`PRAGMA table_info(family_invites)`).all() as Array<{ name: string }>;
    if (!inviteColumns.some((column) => column.name === "member_name")) {
      this.db.exec(`ALTER TABLE family_invites ADD COLUMN member_name TEXT`);
    }
    // The family's member list, shared by every phone in it, as a JSON array of names.
    const householdColumns = this.db.prepare(`PRAGMA table_info(households)`).all() as Array<{ name: string }>;
    if (!householdColumns.some((column) => column.name === "members")) {
      this.db.exec(`ALTER TABLE households ADD COLUMN members TEXT`);
    }
    // Family rules taught by voice ("Rohan does the milk"), as a JSON array.
    if (!householdColumns.some((column) => column.name === "rules")) {
      this.db.exec(`ALTER TABLE households ADD COLUMN rules TEXT`);
    }
  }

  getRules(householdId: string): FamilyRule[] {
    const row = this.db.prepare(`SELECT rules FROM households WHERE id = ?`).get(householdId) as { rules: string | null } | undefined;
    if (row?.rules == null) {
      return [];
    }
    try {
      const parsed: unknown = JSON.parse(row.rules);
      return Array.isArray(parsed) ? (parsed as FamilyRule[]) : [];
    } catch {
      return [];
    }
  }

  setRules(householdId: string, rules: readonly FamilyRule[]): void {
    this.db.prepare(`UPDATE households SET rules = ? WHERE id = ?`).run(JSON.stringify(rules), householdId);
  }

  /** The family's member names, in the order they were added. Empty until a phone sets them. */
  getMembers(householdId: string): string[] {
    const row = this.db.prepare(`SELECT members FROM households WHERE id = ?`).get(householdId) as { members: string | null } | undefined;
    if (row?.members == null) {
      return [];
    }
    try {
      const parsed: unknown = JSON.parse(row.members);
      return Array.isArray(parsed) ? parsed.filter((name): name is string => typeof name === "string") : [];
    } catch {
      return [];
    }
  }

  setMembers(householdId: string, members: readonly string[]): void {
    this.db.prepare(`UPDATE households SET members = ? WHERE id = ?`).run(JSON.stringify(members), householdId);
  }

  /** Creates a household and its first access key in one transaction. */
  createHousehold(householdId: string, keyHash: string, now: number, account: string | null = null): void {
    this.transaction(() => {
      this.db
        .prepare(`INSERT INTO households (id, created_at) VALUES (?, ?)`)
        .run(householdId, now);
      this.addAccessKey(keyHash, householdId, now, account);
    });
  }

  /** The account a key was issued to, or null for a key that is not tied to an account. */
  accountForKey(keyHash: string): string | null {
    const row = this.db
      .prepare(`SELECT account FROM access_keys WHERE key_hash = ?`)
      .get(keyHash) as { account: string | null } | undefined;
    return row?.account ?? null;
  }

  /** Accounts in a household, oldest first. A family can have several members. */
  accountsInHousehold(householdId: string): string[] {
    return (
      this.db.prepare(`SELECT username FROM accounts WHERE household_id = ? ORDER BY created_at`).all(householdId) as Array<{
        username: string;
      }>
    ).map((row) => row.username);
  }

  createFamilyInvite(
    token: string,
    householdId: string,
    invitedBy: string,
    now: number,
    expiresAt: number,
    memberName: string | null = null,
  ): void {
    this.db
      .prepare(`INSERT INTO family_invites (token, household_id, invited_by, created_at, expires_at, member_name) VALUES (?, ?, ?, ?, ?, ?)`)
      .run(token, householdId, invitedBy, now, expiresAt, memberName);
  }

  findFamilyInvite(
    token: string,
  ): { householdId: string; invitedBy: string; expiresAt: number; usedAt: number | null; memberName: string | null } | null {
    const row = this.db
      .prepare(`SELECT household_id, invited_by, expires_at, used_at, member_name FROM family_invites WHERE token = ?`)
      .get(token) as
      | { household_id: string; invited_by: string; expires_at: number; used_at: number | null; member_name: string | null }
      | undefined;
    if (row === undefined) {
      return null;
    }
    return {
      householdId: row.household_id,
      invitedBy: row.invited_by,
      expiresAt: row.expires_at,
      usedAt: row.used_at,
      memberName: row.member_name,
    };
  }

  /** Creates a member's account in an existing family and signs them in, in one step. */
  joinFamily(token: string, username: string, passwordHash: string, keyHash: string, now: number): boolean {
    const invite = this.findFamilyInvite(token);
    if (invite === null || invite.usedAt !== null || this.findAccount(username) !== null) {
      return false;
    }
    this.transaction(() => {
      this.db.prepare(`UPDATE family_invites SET used_at = ? WHERE token = ?`).run(now, token);
      this.db
        .prepare(`INSERT INTO accounts (username, password_hash, household_id, created_at) VALUES (?, ?, ?, ?)`)
        .run(username, passwordHash, invite.householdId, now);
      this.addAccessKey(keyHash, invite.householdId, now, username);
    });
    return true;
  }

  /** Returns the household a key belongs to, or null for an unknown or revoked key. */
  householdForKey(keyHash: string): string | null {
    const row = this.db
      .prepare(`SELECT household_id FROM access_keys WHERE key_hash = ?`)
      .get(keyHash) as { household_id: string } | undefined;
    return row?.household_id ?? null;
  }

  addAccessKey(keyHash: string, householdId: string, now: number, account: string | null = null): void {
    this.db
      .prepare(`INSERT INTO access_keys (key_hash, household_id, created_at, account) VALUES (?, ?, ?, ?)`)
      .run(keyHash, householdId, now, account);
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

  /** Creates a link for one task. Returns false when the task is not on the server yet. */
  createInvite(
    token: string,
    householdId: string,
    taskId: string,
    recipient: string,
    now: number,
    expiresAt: number,
  ): boolean {
    const exists = this.db
      .prepare(`SELECT 1 AS found FROM tasks WHERE household_id = ? AND id = ? AND deleted_at IS NULL`)
      .get(householdId, taskId);
    if (exists === undefined) {
      return false;
    }
    this.db
      .prepare(`INSERT INTO invites (token, household_id, task_id, recipient, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?)`)
      .run(token, householdId, taskId, recipient, now, expiresAt);
    return true;
  }

  /** What a link shows: its task and whether the link is still usable. */
  findInvite(token: string): {
    householdId: string;
    taskId: string;
    recipient: string;
    expiresAt: number;
    title: string;
    owner: string | null;
    dueAt: number | null;
    doneAt: number | null;
  } | null {
    const row = this.db
      .prepare(
        `SELECT i.household_id, i.task_id, i.recipient, i.expires_at, t.title, t.owner, t.due_at, t.done_at
           FROM invites i
           JOIN tasks t ON t.household_id = i.household_id AND t.id = i.task_id
          WHERE i.token = ? AND t.deleted_at IS NULL`,
      )
      .get(token) as
      | {
          household_id: string;
          task_id: string;
          recipient: string;
          expires_at: number;
          title: string;
          owner: string | null;
          due_at: number | null;
          done_at: number | null;
        }
      | undefined;
    if (row === undefined) {
      return null;
    }
    return {
      householdId: row.household_id,
      taskId: row.task_id,
      recipient: row.recipient,
      expiresAt: row.expires_at,
      title: row.title,
      owner: row.owner,
      dueAt: row.due_at,
      doneAt: row.done_at,
    };
  }

  /** Marks the linked task done, as a new change so it syncs to the account's phones. */
  completeTask(householdId: string, taskId: string, now: number): void {
    this.transaction(() => {
      this.db.prepare(`UPDATE households SET next_rev = next_rev + 1 WHERE id = ?`).run(householdId);
      const { next_rev: rev } = this.db
        .prepare(`SELECT next_rev FROM households WHERE id = ?`)
        .get(householdId) as { next_rev: number };
      this.db
        .prepare(`UPDATE tasks SET done_at = ?, updated_at = ?, rev = ? WHERE household_id = ? AND id = ? AND done_at IS NULL`)
        .run(now, now, rev, householdId, taskId);
    });
  }

  /**
   * Removes one member's account and its sign-in keys. The family's tasks stay for the
   * other members. When the last account goes, the whole family space is removed too.
   */
  deleteAccount(username: string, householdId: string): void {
    this.transaction(() => {
      this.db.prepare(`DELETE FROM access_keys WHERE account = ?`).run(username);
      this.db.prepare(`DELETE FROM accounts WHERE username = ?`).run(username);
      const remaining = this.db.prepare(`SELECT COUNT(*) AS count FROM accounts WHERE household_id = ?`).get(householdId) as {
        count: number;
      };
      if (remaining.count === 0) {
        this.db.prepare(`DELETE FROM invites WHERE household_id = ?`).run(householdId);
        this.db.prepare(`DELETE FROM family_invites WHERE household_id = ?`).run(householdId);
        this.db.prepare(`DELETE FROM tasks WHERE household_id = ?`).run(householdId);
        this.db.prepare(`DELETE FROM access_keys WHERE household_id = ?`).run(householdId);
        this.db.prepare(`DELETE FROM households WHERE id = ?`).run(householdId);
      }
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
