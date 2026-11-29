import { describe, expect, it } from "vitest";
import type { Task } from "../../domain/task";
import { displayName, dueLabel, greeting, pickUndo, sortForBoard } from "./boardLogic";

const NOW = new Date(2026, 10, 30, 10, 0);

function task(id: string, dueAt: number | null, doneAt: number | null = null, createdAt = 0): Task {
  return { id, title: id, owner: null, dueAt, doneAt, createdAt, repeat: "none" };
}

describe("board helpers", () => {
  it("names the family and greets by the time of day", () => {
    expect(displayName("sharma_family")).toBe("Sharma family");
    expect(greeting(new Date(2026, 10, 30, 9))).toBe("Good morning");
    expect(greeting(new Date(2026, 10, 30, 14))).toBe("Good afternoon");
    expect(greeting(new Date(2026, 10, 30, 20))).toBe("Good evening");
  });

  it("orders open tasks by time, then those without one, then finished ones", () => {
    const tasks = [task("done", 5, 6), task("undated", null), task("late", 20), task("early", 10)];
    expect(sortForBoard(tasks).map((t) => t.id)).toEqual(["early", "late", "undated", "done"]);
  });

  it("labels a task's time for the board", () => {
    expect(dueLabel(task("x", null), NOW)).toBe("No time set");
    expect(dueLabel(task("x", new Date(2026, 10, 30, 16).getTime()), NOW)).toBe("4:00 PM");
  });
});

describe("pickUndo", () => {
  const now = 1_000_000;

  it("offers the newest of a save and a delete from the last minute", () => {
    expect(pickUndo(now - 5_000, 1, null, now)).toBe("saved");
    expect(pickUndo(null, 0, now - 5_000, now)).toBe("deleted");
    expect(pickUndo(now - 9_000, 1, now - 2_000, now)).toBe("deleted");
    expect(pickUndo(now - 2_000, 1, now - 9_000, now)).toBe("saved");
  });

  it("offers nothing for old changes or a save with nothing left in it", () => {
    expect(pickUndo(now - 90_000, 1, now - 90_000, now)).toBeNull();
    expect(pickUndo(now - 1_000, 0, null, now)).toBeNull();
  });
});
