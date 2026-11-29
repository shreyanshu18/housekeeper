import type { SQLiteDatabase } from "expo-sqlite";

/**
 * Schema is versioned with SQLite's user_version pragma. Add a new block
 * with the next version number for every schema change; never edit a
 * block that has shipped.
 */
export const LATEST_SCHEMA_VERSION = 2;

export async function migrateDatabase(db: SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ user_version: number }>("PRAGMA user_version");
  let version = row?.user_version ?? 0;

  if (version < 1) {
    await db.execAsync(`
      PRAGMA journal_mode = 'wal';
      CREATE TABLE IF NOT EXISTS tasks (
        id         TEXT PRIMARY KEY NOT NULL,
        title      TEXT NOT NULL CHECK (length(title) > 0),
        owner      TEXT,
        due_at     INTEGER,
        done_at    INTEGER,
        created_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS tasks_open_due ON tasks (done_at, due_at);
      PRAGMA user_version = 1;
    `);
    version = 1;
  }

  if (version < 2) {
    // Sync support: last-change time, soft deletion (tombstones) and a dirty flag
    // for changes not yet pushed. sync_state holds the pull cursor.
    await db.withTransactionAsync(async () => {
      await db.execAsync(`
        ALTER TABLE tasks ADD COLUMN updated_at INTEGER NOT NULL DEFAULT 0;
        ALTER TABLE tasks ADD COLUMN deleted_at INTEGER;
        ALTER TABLE tasks ADD COLUMN dirty INTEGER NOT NULL DEFAULT 1;
        UPDATE tasks SET updated_at = created_at;
        CREATE TABLE IF NOT EXISTS sync_state (
          key   TEXT PRIMARY KEY NOT NULL,
          value TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS tasks_dirty ON tasks (dirty);
        PRAGMA user_version = 2;
      `);
    });
    version = 2;
  }
}
