import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { parseTask } from "../domain/parseTask";
import { splitSentence } from "../domain/split";
import type { NewTask, Repeat, Task } from "../domain/task";
import { readStore, writeStore, type StoredState } from "./persistence";

/** Family members the design uses. Anyone else can be named too. */
export const DEFAULT_MEMBERS = ["Papa", "Mum", "Rohan", "Dadi"] as const;

export interface HouseholdValue {
  readonly tasks: readonly Task[];
  readonly members: readonly string[];
  readonly lastSavedIds: readonly string[];
  readonly account: { readonly name: string } | null;
  getTask: (id: string) => Task | undefined;
  /** Parses one sentence into tasks, saves them and returns what was saved. */
  captureSentence: (sentence: string, now?: Date) => Task[];
  addTask: (input: NewTask & { readonly repeat?: Repeat }) => Task;
  toggleDone: (id: string, now?: Date) => void;
  updateRepeat: (id: string, repeat: Repeat) => void;
  removeTask: (id: string) => void;
  undoLastSaved: () => void;
  signUp: (name: string, password: string) => Promise<void>;
  signIn: (name: string, password: string) => Promise<void>;
  signOut: () => void;
}

const HouseholdContext = createContext<HouseholdValue | null>(null);

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Sample tasks from the design's Board, due today. */
function seedState(now: Date): StoredState {
  const at = (hour: number, minute = 0) => new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute).getTime();
  const created = now.getTime();
  return {
    version: 1,
    tasks: [
      { id: "seed-meeting", title: "Rohan's parent meeting", owner: "Papa", dueAt: at(16), doneAt: null, createdAt: created, repeat: "none" },
      { id: "seed-milk", title: "Buy milk", owner: "Rohan", dueAt: at(19), doneAt: null, createdAt: created, repeat: "none" },
      { id: "seed-medicine", title: "Dadi's medicine", owner: "Mum", dueAt: at(20), doneAt: null, createdAt: created, repeat: "daily" },
    ],
    lastSavedIds: [],
    account: null,
  };
}

/** Hashes a password with SHA-256 and a random salt. A demo account, kept only in this browser. */
async function hashPassword(password: string, salt: string): Promise<string> {
  const bytes = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function HouseholdProvider({ children }: { readonly children: ReactNode }) {
  const [state, setState] = useState<StoredState>(() => readStore() ?? seedState(new Date()));

  useEffect(() => {
    writeStore(state);
  }, [state]);

  const knownNames = useMemo(() => {
    const names = new Set<string>(DEFAULT_MEMBERS);
    for (const task of state.tasks) {
      if (task.owner) {
        names.add(task.owner);
      }
    }
    return [...names];
  }, [state.tasks]);

  const getTask = useCallback((id: string) => state.tasks.find((task) => task.id === id), [state.tasks]);

  const addTask = useCallback((input: NewTask & { readonly repeat?: Repeat }): Task => {
    const task: Task = {
      id: newId(),
      title: input.title,
      owner: input.owner,
      dueAt: input.dueAt,
      doneAt: null,
      createdAt: Date.now(),
      repeat: input.repeat ?? "none",
    };
    setState((current) => ({ ...current, tasks: [...current.tasks, task], lastSavedIds: [task.id] }));
    return task;
  }, []);

  const captureSentence = useCallback(
    (sentence: string, now: Date = new Date()): Task[] => {
      const parsed = splitSentence(sentence)
        .map((part) => parseTask(part, { now, knownNames }))
        .filter((task): task is NonNullable<typeof task> => task !== null);
      if (parsed.length === 0) {
        return [];
      }
      const saved: Task[] = parsed.map((task) => ({
        id: newId(),
        title: task.title,
        owner: task.owner,
        dueAt: task.dueAt,
        doneAt: null,
        createdAt: now.getTime(),
        repeat: "none",
      }));
      setState((current) => ({
        ...current,
        tasks: [...current.tasks, ...saved],
        lastSavedIds: saved.map((task) => task.id),
      }));
      return saved;
    },
    [knownNames],
  );

  const toggleDone = useCallback((id: string, now: Date = new Date()) => {
    setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) =>
        task.id === id ? { ...task, doneAt: task.doneAt === null ? now.getTime() : null } : task,
      ),
    }));
  }, []);

  const updateRepeat = useCallback((id: string, repeat: Repeat) => {
    setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (task.id === id ? { ...task, repeat } : task)),
    }));
  }, []);

  const removeTask = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => task.id !== id),
      lastSavedIds: current.lastSavedIds.filter((savedId) => savedId !== id),
    }));
  }, []);

  const undoLastSaved = useCallback(() => {
    setState((current) => ({
      ...current,
      tasks: current.tasks.filter((task) => !current.lastSavedIds.includes(task.id)),
      lastSavedIds: [],
    }));
  }, []);

  const signUp = useCallback(async (name: string, password: string) => {
    const salt = newId();
    const hash = await hashPassword(password, salt);
    setState((current) => ({
      ...current,
      account: { name: name.trim(), salt, passwordHash: hash },
    }));
  }, []);

  const signIn = useCallback(async (name: string, password: string) => {
    const account = state.account;
    if (account === null || account.name.toLowerCase() !== name.trim().toLowerCase()) {
      throw new Error("No account with that name on this device.");
    }
    const hash = await hashPassword(password, account.salt);
    if (hash !== account.passwordHash) {
      throw new Error("Wrong password.");
    }
  }, [state.account]);

  const signOut = useCallback(() => {
    setState((current) => ({ ...current, account: null }));
  }, []);

  const value = useMemo<HouseholdValue>(
    () => ({
      tasks: state.tasks,
      members: knownNames,
      lastSavedIds: state.lastSavedIds,
      account: state.account ? { name: state.account.name } : null,
      getTask,
      captureSentence,
      addTask,
      toggleDone,
      updateRepeat,
      removeTask,
      undoLastSaved,
      signUp,
      signIn,
      signOut,
    }),
    [state, knownNames, getTask, captureSentence, addTask, toggleDone, updateRepeat, removeTask, undoLastSaved, signUp, signIn, signOut],
  );

  return <HouseholdContext.Provider value={value}>{children}</HouseholdContext.Provider>;
}

export function useHousehold(): HouseholdValue {
  const value = useContext(HouseholdContext);
  if (value === null) {
    throw new Error("useHousehold must be used inside HouseholdProvider");
  }
  return value;
}
