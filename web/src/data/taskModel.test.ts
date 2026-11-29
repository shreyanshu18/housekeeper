import { describe, expect, it } from "vitest";
import type { WireTaskWithRev } from "../api/client";
import {
  addTasks,
  deleteLocal,
  dirtyBatch,
  emptyState,
  markPushed,
  mergeRemote,
  nextTimestamp,
  rebase,
  restoreLocal,
  setRepeatLocal,
  toggleDoneLocal,
  undoLastSave,
  visibleTasks,
} from "./taskModel";

const T0 = 1_000_000;

function oneTask(title = "Buy milk") {
  const state = addTasks(emptyState(), [{ title, owner: "Rohan", dueAt: null }], T0);
  return { state, id: state.tasks[0].id };
}

function remote(task: Partial<WireTaskWithRev> & Pick<WireTaskWithRev, "id">): WireTaskWithRev {
  return {
    title: "Remote",
    owner: null,
    dueAt: null,
    doneAt: null,
    updatedAt: T0,
    deletedAt: null,
    repeat: "none",
    rev: 1,
    ...task,
  };
}

describe("local changes", () => {
  it("adds tasks as dirty and shows them", () => {
    const { state } = oneTask();
    expect(state.tasks).toHaveLength(1);
    expect(state.tasks[0].dirty).toBe(true);
    expect(visibleTasks(state)[0].title).toBe("Buy milk");
  });

  it("toggles done and stamps the change", () => {
    const { state, id } = oneTask();
    const done = toggleDoneLocal(state, id, T0 + 10);
    expect(visibleTasks(done)[0].doneAt).not.toBeNull();
    expect(done.tasks[0].updatedAt).toBe(T0 + 10);
  });

  it("deletes with a tombstone that stays dirty so it can sync", () => {
    const { state, id } = oneTask();
    const deleted = deleteLocal(state, id, T0 + 5);
    expect(visibleTasks(deleted)).toHaveLength(0);
    expect(deleted.tasks[0].deletedAt).toBe(T0 + 5);
    expect(deleted.tasks[0].dirty).toBe(true);
  });

  it("brings a deleted task back with a newer stamp, so the undo reaches other phones", () => {
    const { state, id } = oneTask();
    const restored = restoreLocal(deleteLocal(state, id, T0 + 5), id, T0 + 6);
    expect(visibleTasks(restored).map((task) => task.title)).toEqual(["Buy milk"]);
    expect(restored.tasks[0].deletedAt).toBeNull();
    expect(restored.tasks[0].updatedAt).toBe(T0 + 6);
    expect(restored.tasks[0].dirty).toBe(true);
  });

  it("sets the repeat setting", () => {
    const { state, id } = oneTask();
    expect(visibleTasks(setRepeatLocal(state, id, "monthly", T0 + 1))[0].repeat).toBe("monthly");
  });

  it("undo removes everything the last sentence saved, and keeps earlier tasks", () => {
    const { state } = oneTask();
    const second = addTasks(state, [{ title: "Call plumber", owner: null, dueAt: null }], T0 + 1);
    const undone = undoLastSave(second, T0 + 2);
    expect(visibleTasks(undone).map((task) => task.title)).toEqual(["Buy milk"]);
  });
});

describe("clock floor", () => {
  it("never stamps earlier than a time already seen from the server", () => {
    const seen = mergeRemote(emptyState(), [remote({ id: "a", updatedAt: T0 + 60_000 })], 1);
    // A phone whose clock is a minute behind still stamps after the server's newest change.
    expect(nextTimestamp(seen, T0)).toBe(T0 + 60_001);
  });

  it("an edit from a slow clock still wins over older server state", () => {
    const seen = mergeRemote(emptyState(), [remote({ id: "a", updatedAt: T0 + 60_000 })], 1);
    const edited = toggleDoneLocal(seen, "a", T0);
    expect(edited.tasks[0].updatedAt).toBeGreaterThan(T0 + 60_000);
  });
});

describe("pushing", () => {
  it("sends dirty tasks oldest first and marks them clean once pushed", () => {
    const { state } = oneTask();
    const second = addTasks(state, [{ title: "Second", owner: null, dueAt: null }], T0 + 1);
    const batch = dirtyBatch(second, 10);
    expect(batch.map((task) => task.title)).toEqual(["Buy milk", "Second"]);
    expect(markPushed(second, batch).tasks.every((task) => !task.dirty)).toBe(true);
  });

  it("keeps a task dirty when it changed while its push was in flight", () => {
    const { state, id } = oneTask();
    const sent = dirtyBatch(state, 10);
    const edited = toggleDoneLocal(state, id, T0 + 99);
    expect(markPushed(edited, sent).tasks[0].dirty).toBe(true);
  });
});

describe("rebasing a sync onto edits made while it ran", () => {
  it("keeps a task edited during the sync, and takes synced versions of the rest", () => {
    const { state: snapshot, id } = oneTask();
    const synced = markPushed(snapshot, dirtyBatch(snapshot, 10));
    const editedDuringSync = toggleDoneLocal(snapshot, id, T0 + 50);

    const rebased = rebase(editedDuringSync, snapshot, synced);
    expect(rebased.tasks[0].doneAt).not.toBeNull();
    expect(rebased.tasks[0].dirty).toBe(true);
  });

  it("adds tasks the server sent during the sync", () => {
    const snapshot = emptyState();
    const result = mergeRemote(snapshot, [remote({ id: "new-from-server", title: "Arrived" })], 4);
    const rebased = rebase(snapshot, snapshot, result);
    expect(rebased.tasks.map((task) => task.title)).toEqual(["Arrived"]);
    expect(rebased.cursor).toBe(4);
  });
});

describe("merging server changes", () => {
  it("applies a server task that has no local edits", () => {
    const state = mergeRemote(emptyState(), [remote({ id: "x", title: "From phone B" })], 7);
    expect(state.tasks[0]).toMatchObject({ id: "x", title: "From phone B", dirty: false });
    expect(state.cursor).toBe(7);
  });

  it("does not overwrite a task with unsent local edits", () => {
    const synced = mergeRemote(emptyState(), [remote({ id: "x", title: "Shared" })], 1);
    const local = toggleDoneLocal(synced, "x", T0 + 5);
    const merged = mergeRemote(local, [remote({ id: "x", title: "Changed elsewhere", updatedAt: T0 + 9 })], 2);
    expect(merged.tasks[0].title).toBe("Shared");
    expect(merged.tasks[0].dirty).toBe(true);
  });

  it("applies server deletions", () => {
    const state = mergeRemote(emptyState(), [remote({ id: "x", deletedAt: T0 + 3, updatedAt: T0 + 3 })], 1);
    expect(visibleTasks(state)).toHaveLength(0);
  });
});
