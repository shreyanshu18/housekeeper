import type { Task } from "../domain/task";

/** Everything the app keeps, in this browser only. */
export interface StoredState {
  readonly version: 1;
  readonly tasks: readonly Task[];
  readonly lastSavedIds: readonly string[];
  readonly account: { readonly name: string; readonly salt: string; readonly passwordHash: string } | null;
}

const STORAGE_KEY = "housekeeper.v1";

/** Reads saved state. Returns null when there is none or it cannot be read. */
export function readStore(): StoredState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    if (parsed.version !== 1 || !Array.isArray(parsed.tasks)) {
      return null;
    }
    return {
      version: 1,
      tasks: parsed.tasks,
      lastSavedIds: Array.isArray(parsed.lastSavedIds) ? parsed.lastSavedIds : [],
      account: parsed.account ?? null,
    };
  } catch {
    // Private browsing or blocked storage: the app still works for this visit.
    return null;
  }
}

export function writeStore(state: StoredState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: keep running with in-memory state.
  }
}
