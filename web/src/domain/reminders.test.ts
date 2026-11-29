import { describe, expect, it } from "vitest";
import { dueSoon, timingLine } from "./reminders";
import type { Task } from "./task";

const NOW = new Date(2026, 10, 30, 15, 45).getTime();
const MINUTE = 60_000;

function task(id: string, dueAt: number | null, doneAt: number | null = null): Task {
  return { id, title: id, owner: null, dueAt, doneAt, createdAt: 0, repeat: "none" };
}

describe("dueSoon", () => {
  it("finds open tasks due within the window, soonest first", () => {
    const tasks = [task("later", NOW + 14 * MINUTE), task("soon", NOW + 5 * MINUTE), task("far", NOW + 60 * MINUTE), task("past", NOW - MINUTE)];
    expect(dueSoon(tasks, NOW, 15).map((t) => t.id)).toEqual(["soon", "later"]);
  });

  it("skips finished tasks and tasks with no time", () => {
    expect(dueSoon([task("done", NOW + 5 * MINUTE, NOW), task("undated", null)], NOW, 15)).toEqual([]);
  });
});

describe("timingLine", () => {
  it("says how long until the task, or how late it is", () => {
    expect(timingLine(NOW + 15 * MINUTE, NOW)).toBe("Starts in 15 minutes.");
    expect(timingLine(NOW, NOW)).toBe("Due now.");
    expect(timingLine(NOW - 10 * MINUTE, NOW)).toBe("10 minutes late.");
  });
});
