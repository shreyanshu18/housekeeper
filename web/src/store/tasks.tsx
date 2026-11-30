import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ApiError } from "../api/client";
import {
  DEFAULT_PREFERENCES,
  loadData,
  loadMe,
  loadPrefs,
  saveData,
  saveMe,
  savePrefs,
  takeNewAccountFlag,
  type Preferences,
} from "../data/cache";
import {
  addTasks,
  deleteLocal,
  restoreLocal,
  emptyState,
  rebase,
  sampleTasks,
  setDueLocal,
  setOwnerLocal,
  setRepeatLocal,
  toggleDoneLocal,
  undoLastSave,
  visibleTasks,
  type LocalState,
} from "../data/taskModel";
import { runSync } from "../data/sync";
import { familyMembers } from "../domain/owners";
import { mergeRules, type AssignRule } from "../domain/rules";
import { refineHinglishTask } from "../domain/hinglish";
import { parseTask } from "../domain/parseTask";
import { splitSentence } from "../domain/split";
import type { Repeat, Task } from "../domain/task";
import { useAuth } from "./auth";

export type SyncStatus = "local" | "syncing" | "synced" | "offline" | "error";

export interface TasksValue {
  /** False until this account's saved tasks have been read. */
  readonly loaded: boolean;
  readonly status: SyncStatus;
  readonly lastSyncedAt: number | null;
  readonly tasks: readonly Task[];
  readonly members: readonly string[];
  readonly lastSavedIds: readonly string[];
  /** When the last sentence was saved in this session, or null. Not kept across reloads. */
  readonly lastSavedAt: number | null;
  /** Changes on this phone that have not reached the server yet. */
  readonly pendingCount: number;
  /** The family member this account is, or null if not chosen yet. */
  readonly me: string | null;
  readonly setMe: (name: string | null) => void;
  readonly prefs: Preferences;
  readonly updatePrefs: (patch: Partial<Preferences>) => void;
  /** Adds a family member by name. Returns false if the name is empty or already listed. */
  readonly addMember: (name: string) => boolean;
  readonly removeMember: (name: string) => void;
  /** Sets the family to exactly these names (first-time setup). */
  readonly setMembers: (names: readonly string[]) => void;
  readonly setOwner: (id: string, owner: string | null) => void;
  /** Teaches a family rule; returns the rules as they were, for Undo. */
  readonly teachRule: (words: string, owner: string) => readonly AssignRule[];
  /** Puts the family rules back to an earlier list. */
  readonly setRules: (rules: readonly AssignRule[]) => void;
  /** Moves a task's due time to `dueAt` (epoch milliseconds). */
  readonly setDue: (id: string, dueAt: number) => void;
  getTask: (id: string) => Task | undefined;
  /** Parses a spoken or typed sentence into tasks, saves them and returns what was saved. */
  captureSentence: (sentence: string, now?: Date) => Task[];
  toggleDone: (id: string) => void;
  updateRepeat: (id: string, repeat: Repeat) => void;
  removeTask: (id: string) => void;
  /** The task deleted last in this session, for the board's Undo. Null once undone. */
  readonly lastDeleted: { readonly id: string; readonly title: string; readonly at: number } | null;
  /** Brings back the task deleted last. */
  readonly undoDelete: () => void;
  undoLastSaved: () => void;
  syncNow: () => Promise<void>;
}

const TasksContext = createContext<TasksValue | null>(null);

/** How long to wait after a change before syncing, so quick edits go together. */
const SYNC_DEBOUNCE_MS = 800;
/** How often to check for changes from other devices while the app is open. */
const PERIODIC_SYNC_MS = 30_000;

export function TasksProvider({ children }: { readonly children: ReactNode }) {
  const { session, api, expire } = useAuth();
  const [local, setLocal] = useState<LocalState | null>(null);
  const [status, setStatus] = useState<SyncStatus>("local");
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [lastDeleted, setLastDeleted] = useState<TasksValue["lastDeleted"]>(null);
  const [me, setMeState] = useState<string | null>(null);
  const [prefs, setPrefsState] = useState<Preferences>(DEFAULT_PREFERENCES);

  // Refs hold the latest values for callbacks and timers, so they never act on a stale copy.
  const localRef = useRef<LocalState | null>(null);
  const sessionRef = useRef(session);
  const inFlightRef = useRef<Promise<void> | null>(null);
  const queuedRef = useRef(false);
  const syncAgainRef = useRef<() => Promise<void>>(async () => undefined);
  // The family list is shared by every phone in the family; it is checked after each task sync.
  const syncMembersRef = useRef<(key: string) => Promise<void>>(async () => undefined);

  const commit = useCallback((next: LocalState | null) => {
    localRef.current = next;
    setLocal(next);
  }, []);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  const syncNow = useCallback(async (): Promise<void> => {
    const current = sessionRef.current;
    if (current === null) {
      return;
    }
    if (inFlightRef.current !== null) {
      // A sync is already running: run once more afterwards, so nothing waits for the next timer.
      queuedRef.current = true;
      return inFlightRef.current;
    }

    const run = (async () => {
      const snapshot = localRef.current;
      if (snapshot === null) {
        return;
      }
      setStatus("syncing");
      try {
        const result = await runSync(api, current.key, snapshot);
        // Ignore the result if the person signed out while the sync was running.
        if (sessionRef.current?.key !== current.key || localRef.current === null) {
          return;
        }
        commit(rebase(localRef.current, snapshot, result));
        setLastSyncedAt(Date.now());
        setStatus("synced");
        void syncMembersRef.current(current.key);
      } catch (error) {
        if (error instanceof ApiError && error.kind === "unauthorized") {
          expire();
          return;
        }
        setStatus(error instanceof ApiError && (error.kind === "offline" || error.kind === "timeout") ? "offline" : "error");
      }
    })();

    inFlightRef.current = run;
    try {
      await run;
    } finally {
      inFlightRef.current = null;
    }
    if (queuedRef.current) {
      queuedRef.current = false;
      await syncAgainRef.current();
    }
  }, [api, commit, expire]);

  // Points the queue at the latest sync function, without the function naming itself.
  useEffect(() => {
    syncAgainRef.current = syncNow;
  }, [syncNow]);

  // Load this account's saved tasks when it signs in, and sign out cleanly when it leaves.
  const sessionKey = session?.key ?? null;
  useEffect(() => {
    const active = sessionRef.current;
    if (active === null) {
      commit(null);
      setStatus("local");
      setLastSyncedAt(null);
      setMeState(null);
      return;
    }
    setMeState(loadMe(active.username));
    setPrefsState(loadPrefs(active.username));
    let state = loadData(active.username) ?? emptyState();
    if (takeNewAccountFlag(active.username) && state.tasks.length === 0) {
      state = addTasks(state, sampleTasks(Date.now()), Date.now());
    }
    commit(state);
    setStatus("syncing");
    void syncNow();
  }, [sessionKey, commit, syncNow]);

  // Keep this account's copy on the device up to date.
  useEffect(() => {
    if (session !== null && local !== null) {
      saveData(session.username, local);
    }
  }, [session, local]);

  // Sync shortly after local changes.
  useEffect(() => {
    if (sessionKey === null || local === null || !local.tasks.some((task) => task.dirty)) {
      return undefined;
    }
    const timer = window.setTimeout(() => void syncNow(), SYNC_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [local, sessionKey, syncNow]);

  // Check for other devices' changes periodically, and when the app comes back online or into view.
  useEffect(() => {
    if (sessionKey === null) {
      return undefined;
    }
    const interval = window.setInterval(() => void syncNow(), PERIODIC_SYNC_MS);
    const onOnline = () => void syncNow();
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void syncNow();
      }
    };
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [sessionKey, syncNow]);

  const mutate = useCallback(
    (change: (state: LocalState, now: number) => LocalState) => {
      const base = localRef.current;
      if (base !== null) {
        commit(change(base, Date.now()));
      }
    },
    [commit],
  );

  const tasks = useMemo(() => (local === null ? [] : visibleTasks(local)), [local]);

  const members = useMemo(() => familyMembers(prefs.members, tasks.map((task) => task.owner)), [tasks, prefs.members]);

  const getTask = useCallback((id: string) => tasks.find((task) => task.id === id), [tasks]);

  const captureSentence = useCallback(
    (sentence: string, now: Date = new Date()): Task[] => {
      const base = localRef.current;
      if (base === null) {
        return [];
      }
      const knownNames = [...members];
      const inputs = splitSentence(sentence)
        .map((part) => refineHinglishTask(part, { now, knownNames, me }) ?? parseTask(part, { now, knownNames, me }))
        .filter((parsed): parsed is NonNullable<typeof parsed> => parsed !== null)
        .map((parsed) => ({ title: parsed.title, owner: parsed.owner, dueAt: parsed.dueAt }));
      if (inputs.length === 0) {
        return [];
      }
      const next = addTasks(base, inputs, now.getTime());
      commit(next);
      setLastSavedAt(Date.now());
      return visibleTasks(next).filter((task) => next.lastSavedIds.includes(task.id));
    },
    [commit, members, me],
  );

  const setMe = useCallback(
    (name: string | null) => {
      const current = sessionRef.current;
      if (current !== null) {
        saveMe(current.username, name);
      }
      setMeState(name);
    },
    [],
  );

  const updatePrefs = useCallback(
    (patch: Partial<Preferences>) => {
      const current = sessionRef.current;
      setPrefsState((previous) => {
        const next = { ...previous, ...patch };
        if (current !== null) {
          savePrefs(current.username, next);
        }
        return next;
      });
    },
    [],
  );

  // The latest member list, for the shared-list check that runs after each sync.
  const prefsMembersRef = useRef<readonly string[]>(prefs.members);
  const prefsFamilyRef = useRef<string | null>(prefs.familyName);
  const prefsRulesRef = useRef<readonly AssignRule[]>(prefs.rules);
  useEffect(() => {
    prefsMembersRef.current = prefs.members;
    prefsFamilyRef.current = prefs.familyName;
    prefsRulesRef.current = prefs.rules;
  }, [prefs.members, prefs.familyName, prefs.rules]);

  /** Sends the family list to the server, so every phone in the family has it. Offline is fine: the next sync merges. */
  const pushMembers = useCallback(
    (list: readonly string[]) => {
      const current = sessionRef.current;
      if (current !== null) {
        void api.putMembers(current.key, list).catch(() => undefined);
      }
    },
    [api],
  );

  // After each task sync: names added on any phone reach this one, and names added here reach the others.
  useEffect(() => {
    syncMembersRef.current = async (key: string) => {
      try {
        const { members: remote, family, rules: remoteRules } = await api.getMembers(key);
        if (sessionRef.current?.key !== key) {
          return;
        }
        if (family !== null && family !== prefsFamilyRef.current) {
          updatePrefs({ familyName: family });
        }
        const local = prefsMembersRef.current;
        const merged = [...remote];
        for (const name of local) {
          if (!merged.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
            merged.push(name);
          }
        }
        const localRules = prefsRulesRef.current;
        const rules = mergeRules(remoteRules, localRules);
        if (merged.length !== remote.length || JSON.stringify(rules) !== JSON.stringify(mergeRules(remoteRules, []))) {
          await api.putMembers(key, merged, rules);
        }
        if (JSON.stringify(rules) !== JSON.stringify(localRules)) {
          updatePrefs({ rules });
        }
        if (merged.join("|") !== local.join("|")) {
          updatePrefs({ members: merged });
        }
      } catch {
        // Offline or an older server: the list is checked again after the next sync.
      }
    };
  }, [api, updatePrefs]);

  const addMember = useCallback(
    (name: string): boolean => {
      const clean = name.trim().replace(/\s+/g, " ").slice(0, 24);
      if (clean.length === 0) {
        return false;
      }
      // Start from the family as shown, so a family using the sample names keeps them.
      const base = prefs.members.length > 0 ? prefs.members : members;
      if (base.some((member) => member.toLowerCase() === clean.toLowerCase())) {
        return false;
      }
      const next = [...base, clean];
      updatePrefs({ members: next });
      pushMembers(next);
      return true;
    },
    [members, prefs.members, updatePrefs, pushMembers],
  );

  const removeMember = useCallback(
    (name: string) => {
      const base = prefs.members.length > 0 ? prefs.members : members;
      const next = base.filter((member) => member !== name);
      updatePrefs({ members: next });
      pushMembers(next);
    },
    [members, prefs.members, updatePrefs, pushMembers],
  );

  const setMembers = useCallback(
    (names: readonly string[]) => {
      const cleaned = names.map((name) => name.trim().replace(/\s+/g, " ").slice(0, 24)).filter((name) => name.length > 0);
      // Nothing heard: keep the family as it is.
      if (cleaned.length === 0) {
        return;
      }
      const next = familyMembers(cleaned, []);
      updatePrefs({ members: next });
      pushMembers(next);
    },
    [updatePrefs, pushMembers],
  );

  const setRules = useCallback(
    (rules: readonly AssignRule[]) => {
      updatePrefs({ rules });
      const current = sessionRef.current;
      if (current !== null) {
        void api.putMembers(current.key, prefsMembersRef.current, rules).catch(() => undefined);
      }
    },
    [api, updatePrefs],
  );

  const teachRule = useCallback(
    (words: string, owner: string) => {
      const before = prefs.rules;
      setRules(mergeRules(before, [{ words, owner, at: Date.now() }]));
      return before;
    },
    [prefs.rules, setRules],
  );

  const setOwner = useCallback(
    (id: string, owner: string | null) => mutate((state, now) => setOwnerLocal(state, id, owner, now)),
    [mutate],
  );

  const setDue = useCallback(
    (id: string, dueAt: number) => mutate((state, now) => setDueLocal(state, id, dueAt, now)),
    [mutate],
  );

  const toggleDone = useCallback((id: string) => mutate((state, now) => toggleDoneLocal(state, id, now)), [mutate]);
  const updateRepeat = useCallback(
    (id: string, repeat: Repeat) => mutate((state, now) => setRepeatLocal(state, id, repeat, now)),
    [mutate],
  );
  const removeTask = useCallback(
    (id: string) => {
      const title = localRef.current?.tasks.find((task) => task.id === id)?.title ?? "";
      mutate((state, now) => deleteLocal(state, id, now));
      setLastDeleted({ id, title, at: Date.now() });
    },
    [mutate],
  );
  const undoDelete = useCallback(() => {
    const deleted = lastDeleted;
    if (deleted !== null) {
      mutate((state, now) => restoreLocal(state, deleted.id, now));
      setLastDeleted(null);
    }
  }, [lastDeleted, mutate]);
  const undoLastSaved = useCallback(() => mutate((state, now) => undoLastSave(state, now)), [mutate]);

  const value = useMemo<TasksValue>(
    () => ({
      loaded: local !== null,
      status: session === null ? "local" : status,
      lastSyncedAt,
      tasks,
      members,
      lastSavedIds: local?.lastSavedIds ?? [],
      lastSavedAt,
      pendingCount: local?.tasks.filter((task) => task.dirty).length ?? 0,
me,
      setMe,
      prefs,
      updatePrefs,
      addMember,
      removeMember,
      setMembers,
      setOwner,
      teachRule,
      setRules,
      setDue,
      getTask,
      captureSentence,
      toggleDone,
      updateRepeat,
      removeTask,
      lastDeleted,
      undoDelete,
      undoLastSaved,
      syncNow,
    }),
    [local, session, status, lastSyncedAt, lastSavedAt, tasks, members, me, setMe, prefs, updatePrefs, addMember, removeMember, setMembers, setOwner, teachRule, setRules, setDue, getTask, captureSentence, toggleDone, updateRepeat, removeTask, lastDeleted, undoDelete, undoLastSaved, syncNow],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks(): TasksValue {
  const value = useContext(TasksContext);
  if (value === null) {
    throw new Error("useTasks must be used inside TasksProvider");
  }
  return value;
}
