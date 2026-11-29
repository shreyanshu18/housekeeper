import type { SQLiteDatabase } from "expo-sqlite";
import { applyRemoteTasks, getDirtyTasks, getPullCursor, markPushed, setPullCursor } from "../db/sync";
import type { SyncClient } from "./protocol";

const PUSH_BATCH_SIZE = 500;
const PULL_PAGE_SIZE = 500;
/** Upper bound on pages per sync so a misbehaving server cannot loop forever. */
const MAX_PAGES = 100;

export interface SyncResult {
  readonly pushed: number;
  readonly pulled: number;
}

/**
 * One full sync cycle: push local changes, then pull remote changes.
 * Pushing first means local edits win over remote state until the server
 * has them, and pulling skips any row that still has unsent edits.
 */
export async function runSync(db: SQLiteDatabase, client: SyncClient, key: string): Promise<SyncResult> {
  let pushed = 0;
  for (let round = 0; round < MAX_PAGES; round += 1) {
    const batch = await getDirtyTasks(db, PUSH_BATCH_SIZE);
    if (batch.length === 0) {
      break;
    }
    await client.pushTasks(key, batch);
    for (const task of batch) {
      await markPushed(db, task);
    }
    pushed += batch.length;
    if (batch.length < PUSH_BATCH_SIZE) {
      break;
    }
  }

  let pulled = 0;
  let cursor = await getPullCursor(db);
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const result = await client.pullTasks(key, cursor, PULL_PAGE_SIZE);
    await applyRemoteTasks(db, result.tasks);
    pulled += result.tasks.length;
    cursor = result.rev;
    await setPullCursor(db, cursor);
    if (!result.hasMore) {
      break;
    }
  }

  return { pushed, pulled };
}
