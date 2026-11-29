import { describe, expect, it } from "vitest";
import { addDays, dayKey, dayLabel, firstClash, monthLabel, tasksForDay, weekDays } from "./day";
import type { Task } from "./task";

const NOW = new Date(2026, 10, 29, 10, 0);

function task(id: string, dueAt: number | null, doneAt: number | null = null): Task {
  return { id, title: id, owner: null, dueAt, doneAt, createdAt: 0, repeat: "none" };
}

describe("dayKey and addDays", () => {
  it("writes a local date with leading zeros", () => {
    expect(dayKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });

  it("moves across month and year ends", () => {
    expect(addDays("2026-11-30", 1)).toBe("2026-12-01");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });
});

describe("dayLabel", () => {
  it("names the days around today", () => {
    expect(dayLabel("2026-11-29", NOW)).toBe("Today");
    expect(dayLabel("2026-11-28", NOW)).toBe("Yesterday");
    expect(dayLabel("2026-11-30", NOW)).toBe("Tomorrow");
  });

  it("gives other days a short date", () => {
    expect(dayLabel("2026-12-03", NOW)).toBe("Thu 3 Dec");
  });
});

describe("firstClash", () => {
  const four = new Date(2026, 11, 2, 16, 0).getTime();
  const owned = (id: string, owner: string, dueAt: number, doneAt: number | null = null): Task => ({ ...task(id, dueAt, doneAt), owner });

  it("finds one person with two open things at the same time", () => {
    const clash = firstClash([owned("dentist", "Papa", four), owned("meeting", "Papa", four), owned("milk", "Rohan", four)]);
    expect(clash?.owner).toBe("Papa");
    expect(clash?.tasks.map((t) => t.id)).toEqual(["dentist", "meeting"]);
  });

  it("ignores different people, different times and finished tasks", () => {
    expect(firstClash([owned("a", "Papa", four), owned("b", "Mum", four)])).toBeNull();
    expect(firstClash([owned("a", "Papa", four), owned("b", "Papa", four + 60_000)])).toBeNull();
    expect(firstClash([owned("a", "Papa", four), owned("b", "Papa", four, four)])).toBeNull();
  });
});

describe("weekDays and monthLabel", () => {
  it("gives Monday to Sunday of the week holding a day", () => {
    expect(weekDays("2026-12-02")).toEqual([
      "2026-11-30",
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
    ]);
    expect(weekDays("2026-12-06")[0]).toBe("2026-11-30");
  });

  it("names one month, two months, or two years", () => {
    expect(monthLabel(weekDays("2026-12-09"))).toBe("December 2026");
    expect(monthLabel(weekDays("2026-11-30"))).toBe("November – December 2026");
    expect(monthLabel(weekDays("2026-12-31"))).toBe("December 2026 – January 2027");
  });
});

describe("tasksForDay", () => {
  const at = (day: number, hour: number) => new Date(2026, 10, day, hour, 0).getTime();

  it("shows a task on its own day only", () => {
    const tasks = [task("tomorrow", at(30, 9))];
    expect(tasksForDay(tasks, "2026-11-30", NOW).map((t) => t.id)).toEqual(["tomorrow"]);
    expect(tasksForDay(tasks, "2026-11-29", NOW)).toEqual([]);
  });

  it("shows tasks with no time on today", () => {
    const tasks = [task("undated", null)];
    expect(tasksForDay(tasks, "2026-11-29", NOW)).toHaveLength(1);
    expect(tasksForDay(tasks, "2026-11-30", NOW)).toEqual([]);
  });

  it("keeps an open overdue task on today until it is done", () => {
    const open = task("overdue", at(27, 9));
    const finished = task("finished", at(27, 9), at(27, 10));
    expect(tasksForDay([open, finished], "2026-11-29", NOW).map((t) => t.id)).toEqual(["overdue"]);
    expect(tasksForDay([open], "2026-11-27", NOW).map((t) => t.id)).toEqual(["overdue"]);
    expect(tasksForDay([open], "2026-11-28", NOW)).toEqual([]);
  });
});
