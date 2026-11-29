import type { WireTask, WireTaskWithRev } from "../api/client";
import type { NewTask, Repeat, Task } from "../domain/task";

/**
 * The on-device copy of an account's tasks, with what sync needs:
 * - updatedAt: when the task last changed (drives last-write-wins)
 * - deletedAt: tombstones, so deletions reach other devices
 * - dirty: changed here but not yet pushed
 * - clockFloor: the newest time this device has seen, so local stamps never fall behind
 * - cursor: the server change number this device has pulled up to
 *
 * Everything here is a pure function over LocalState, so the sync rules are testable.
 */
export interface LocalTask {
  readonly id: string;
  readonly title: string;
  readonly owner: string | null;
  readonly dueAt: number | null;
  readonly doneAt: number | null;
  readonly createdAt: number;
  readonly repeat: Repeat;
  readonly updatedAt: number;
  readonly deletedAt: number | null;
  readonly dirty: boolean;
}

export interface LocalState {
  readonly tasks: readonly LocalTask[];
  readonly cursor: number;
  readonly clockFloor: number;
  readonly lastSavedIds: readonly string[];
}

export function emptyState(): LocalState {
  return { tasks: [], cursor: 0, clockFloor: 0, lastSavedIds: [] };
}

/** A stamp for a local change: the clock, but never earlier than anything seen so far. */
export function nextTimestamp(state: LocalState, now: number): number {
  return Math.max(now, state.clockFloor + 1);
}

function withFloor(state: LocalState, timestamp: number): LocalState {
  return timestamp > state.clockFloor ? { ...state, clockFloor: timestamp } : state;
}

function replaceTask(state: LocalState, id: string, change: (task: LocalTask) => LocalTask): LocalState {
  return { ...state, tasks: state.tasks.map((task) => (task.id === id ? change(task) : task)) };
}

/** Tasks the app shows: not deleted, open first (soonest due first), then completed. */
export function visibleTasks(state: LocalState): Task[] {
  return state.tasks
    .filter((task) => task.deletedAt === null)
    .map(({ id, title, owner, dueAt, doneAt, createdAt, repeat }) => ({
      id,
      title,
      owner,
      dueAt,
      doneAt,
      createdAt,
      repeat,
    }));
}

export function addTasks(state: LocalState, inputs: readonly (NewTask & { readonly repeat?: Repeat })[], now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  const created: LocalTask[] = inputs.map((input, index) => ({
    id: newTaskId(timestamp, index),
    title: input.title,
    owner: input.owner,
    dueAt: input.dueAt,
    doneAt: null,
    createdAt: timestamp,
    repeat: input.repeat ?? "none",
    updatedAt: timestamp,
    deletedAt: null,
    dirty: true,
  }));
  return withFloor(
    { ...state, tasks: [...state.tasks, ...created], lastSavedIds: created.map((task) => task.id) },
    timestamp,
  );
}

export function toggleDoneLocal(state: LocalState, id: string, now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  return withFloor(
    replaceTask(state, id, (task) => ({
      ...task,
      doneAt: task.doneAt === null ? timestamp : null,
      updatedAt: timestamp,
      dirty: true,
    })),
    timestamp,
  );
}

export function setRepeatLocal(state: LocalState, id: string, repeat: Repeat, now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  return withFloor(
    replaceTask(state, id, (task) => ({ ...task, repeat, updatedAt: timestamp, dirty: true })),
    timestamp,
  );
}

/** Moves a task's due time (used by "Later" on a reminder). */
export function setDueLocal(state: LocalState, id: string, dueAt: number, now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  return withFloor(
    replaceTask(state, id, (task) => ({ ...task, dueAt, updatedAt: timestamp, dirty: true })),
    timestamp,
  );
}

/** Assigns a task to a family member (or to nobody). */
export function setOwnerLocal(state: LocalState, id: string, owner: string | null, now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  return withFloor(
    replaceTask(state, id, (task) => ({ ...task, owner, updatedAt: timestamp, dirty: true })),
    timestamp,
  );
}

/** Deletion keeps a tombstone so the removal syncs to other devices. */
/** Brings back a deleted task (Undo). The newer stamp wins over the deletion on every phone. */
export function restoreLocal(state: LocalState, id: string, now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  return withFloor(
    replaceTask(state, id, (task) => ({ ...task, deletedAt: null, updatedAt: timestamp, dirty: true })),
    timestamp,
  );
}

export function deleteLocal(state: LocalState, id: string, now: number): LocalState {
  const timestamp = nextTimestamp(state, now);
  return withFloor(
    {
      ...replaceTask(state, id, (task) => ({ ...task, deletedAt: timestamp, updatedAt: timestamp, dirty: true })),
      lastSavedIds: state.lastSavedIds.filter((savedId) => savedId !== id),
    },
    timestamp,
  );
}

/** Removes everything the last sentence saved. */
export function undoLastSave(state: LocalState, now: number): LocalState {
  let current: LocalState = { ...state, lastSavedIds: [] };
  for (const id of state.lastSavedIds) {
    current = deleteLocal(current, id, now);
  }
  return current;
}

/** Local changes waiting to go to the server, oldest first. */
export function dirtyBatch(state: LocalState, limit: number): WireTask[] {
  return state.tasks
    .filter((task) => task.dirty)
    .sort((a, b) => a.updatedAt - b.updatedAt)
    .slice(0, limit)
    .map(toWire);
}

/**
 * After a push, a task is clean only if it has not changed since it was sent. An
 * edit made while the request was in flight stays dirty for the next sync.
 */
export function markPushed(state: LocalState, pushed: readonly WireTask[]): LocalState {
  const sent = new Map(pushed.map((task) => [task.id, task.updatedAt]));
  return {
    ...state,
    tasks: state.tasks.map((task) =>
      sent.get(task.id) === task.updatedAt ? { ...task, dirty: false } : task,
    ),
  };
}

/**
 * Applies server changes. A task with unsent local edits is never overwritten:
 * the local version wins and is pushed on the next sync.
 */
export function mergeRemote(state: LocalState, remote: readonly WireTaskWithRev[], cursor: number): LocalState {
  let next = state;
  for (const incoming of remote) {
    next = withFloor(next, incoming.updatedAt);
    const local = next.tasks.find((task) => task.id === incoming.id);
    if (local?.dirty) {
      continue;
    }
    const merged: LocalTask = {
      id: incoming.id,
      title: incoming.title,
      owner: incoming.owner,
      dueAt: incoming.dueAt,
      doneAt: incoming.doneAt,
      createdAt: local?.createdAt ?? incoming.updatedAt,
      repeat: incoming.repeat,
      updatedAt: incoming.updatedAt,
      deletedAt: incoming.deletedAt,
      dirty: false,
    };
    next = {
      ...next,
      tasks: local
        ? next.tasks.map((task) => (task.id === incoming.id ? merged : task))
        : [...next.tasks, merged],
    };
  }
  return { ...next, cursor };
}

/**
 * Combines the result of a sync with the state as it is now. The sync started from
 * `snapshot`, so anything the person changed while it ran is in `current` and must
 * win; everything else takes the synced version. Keeps edits made during a sync.
 */
export function rebase(current: LocalState, snapshot: LocalState, result: LocalState): LocalState {
  const snapshotById = new Map(snapshot.tasks.map((task) => [task.id, task]));
  const resultById = new Map(result.tasks.map((task) => [task.id, task]));

  const tasks: LocalTask[] = current.tasks.map((task) => {
    const before = snapshotById.get(task.id);
    const synced = resultById.get(task.id);
    const editedDuringSync = before === undefined || before !== task;
    if (editedDuringSync || synced === undefined) {
      return task;
    }
    return synced;
  });

  // Tasks that arrived from the server during the sync and are not on this device yet.
  for (const synced of result.tasks) {
    if (!current.tasks.some((task) => task.id === synced.id)) {
      tasks.push(synced);
    }
  }

  return {
    tasks,
    cursor: result.cursor,
    clockFloor: Math.max(current.clockFloor, result.clockFloor),
    lastSavedIds: current.lastSavedIds,
  };
}

export function toWire(task: LocalTask): WireTask {
  return {
    id: task.id,
    title: task.title,
    owner: task.owner,
    dueAt: task.dueAt,
    doneAt: task.doneAt,
    updatedAt: task.updatedAt,
    deletedAt: task.deletedAt,
    repeat: task.repeat,
  };
}

/** Three sample tasks for a new account, so the board is not empty on the first visit. */
export function sampleTasks(now: number): NewTask[] {
  const day = new Date(now);
  const at = (hour: number, minute = 0) => new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, minute).getTime();
  return [
    { title: "Rohan's parent meeting", owner: "Papa", dueAt: at(16) },
    { title: "Buy milk", owner: "Rohan", dueAt: at(19) },
    { title: "Dadi's medicine", owner: "Mum", dueAt: at(20) },
  ];
}

function newTaskId(timestamp: number, index: number): string {
  return `${timestamp.toString(36)}-${index}-${Math.random().toString(36).slice(2, 8)}`;
}
