import type { ApiClient } from "../api/client";
import { dirtyBatch, markPushed, mergeRemote, type LocalState } from "./taskModel";

const BATCH = 500;
/** Upper bound per sync, so a misbehaving server cannot make the app loop forever. */
const MAX_ROUNDS = 100;

/**
 * One sync cycle: push this device's changes, then pull everyone else's.
 * Pushing first means local edits are sent before remote state is applied.
 * Returns the new state; it throws ApiError when the server cannot be reached.
 */
export async function runSync(api: ApiClient, key: string, state: LocalState): Promise<LocalState> {
  let current = state;

  for (let round = 0; round < MAX_ROUNDS; round += 1) {
    const batch = dirtyBatch(current, BATCH);
    if (batch.length === 0) {
      break;
    }
    await api.pushTasks(key, batch);
    current = markPushed(current, batch);
    if (batch.length < BATCH) {
      break;
    }
  }

  let cursor = current.cursor;
  for (let round = 0; round < MAX_ROUNDS; round += 1) {
    const page = await api.pullTasks(key, cursor, BATCH);
    current = mergeRemote(current, page.tasks, page.rev);
    cursor = page.rev;
    if (!page.hasMore) {
      break;
    }
  }

  return current;
}
