import type { AssignRule } from "../domain/rules";
import type { Session } from "../api/client";
import { emptyState, type LocalState } from "./taskModel";

const SESSION_KEY = "housekeeper.session";

function dataKey(username: string): string {
  return `housekeeper.data.${username}`;
}

function seedKey(username: string): string {
  return `housekeeper.seed.${username}`;
}

/*
 * Storage can be blocked (private browsing) or full. Every read and write is guarded
 * so the app keeps working for the visit; it just does not remember anything.
 */

export function loadSession(): Session | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    const value = JSON.parse(raw) as Partial<Session>;
    return typeof value.key === "string" && typeof value.username === "string"
      ? { key: value.key, username: value.username }
      : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session): void {
  safely(() => window.localStorage.setItem(SESSION_KEY, JSON.stringify(session)));
}

export function clearSession(): void {
  safely(() => window.localStorage.removeItem(SESSION_KEY));
}

export function loadData(username: string): LocalState | null {
  try {
    const raw = window.localStorage.getItem(dataKey(username));
    if (raw === null) {
      return null;
    }
    const parsed = JSON.parse(raw) as Partial<LocalState>;
    if (!Array.isArray(parsed.tasks)) {
      return null;
    }
    return { ...emptyState(), ...parsed, tasks: parsed.tasks };
  } catch {
    return null;
  }
}

export function saveData(username: string, state: LocalState): void {
  safely(() => window.localStorage.setItem(dataKey(username), JSON.stringify(state)));
}

export function clearData(username: string): void {
  safely(() => window.localStorage.removeItem(dataKey(username)));
  safely(() => window.localStorage.removeItem(meKey(username)));
  safely(() => window.localStorage.removeItem(prefsKey(username)));
}

/** Settings and family members an account keeps on this phone. */
export interface Preferences {
  readonly remindersOn: boolean;
  readonly morningSummaryOn: boolean;
  readonly quietFrom: string;
  readonly quietTo: string;
  readonly languages: readonly string[];
  readonly members: readonly string[];
  /** The family's account name (who made the family), as the server reports it. Null until known. */
  readonly familyName: string | null;
  /** Rules taught by voice, shared by the family. */
  readonly rules: readonly AssignRule[];
}

export const DEFAULT_PREFERENCES: Preferences = {
  remindersOn: true,
  morningSummaryOn: true,
  quietFrom: "22:00",
  quietTo: "07:00",
  languages: ["English"],
  members: [],
  familyName: null,
  rules: [],
};

function prefsKey(username: string): string {
  return `housekeeper.prefs.${username}`;
}

export function loadPrefs(username: string): Preferences {
  try {
    const raw = window.localStorage.getItem(prefsKey(username));
    if (raw === null) {
      return DEFAULT_PREFERENCES;
    }
    return { ...DEFAULT_PREFERENCES, ...(JSON.parse(raw) as Partial<Preferences>) };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePrefs(username: string, prefs: Preferences): void {
  safely(() => window.localStorage.setItem(prefsKey(username), JSON.stringify(prefs)));
}

function meKey(username: string): string {
  return `housekeeper.me.${username}`;
}

/** Which family member this account is ("Mine" on the board). Kept on this phone only. */
export function loadMe(username: string): string | null {
  try {
    return window.localStorage.getItem(meKey(username));
  } catch {
    return null;
  }
}

export function saveMe(username: string, name: string | null): void {
  safely(() => {
    if (name === null) {
      window.localStorage.removeItem(meKey(username));
    } else {
      window.localStorage.setItem(meKey(username), name);
    }
  });
}

/** Marks a new account so the sample tasks are added the first time its board opens. */
export function markNewAccount(username: string): void {
  safely(() => window.localStorage.setItem(seedKey(username), "1"));
}

/** Returns true once, if the account was just created on this device. */
export function takeNewAccountFlag(username: string): boolean {
  try {
    const flagged = window.localStorage.getItem(seedKey(username)) === "1";
    if (flagged) {
      window.localStorage.removeItem(seedKey(username));
    }
    return flagged;
  } catch {
    return false;
  }
}

function safely(work: () => void): void {
  try {
    work();
  } catch {
    // Storage is full or blocked; the app keeps running from memory.
  }
}
