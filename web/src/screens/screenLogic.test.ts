import { describe, expect, it } from "vitest";
import type { Task } from "../domain/task";
import { namesFrom } from "./OnboardingScreens";
import { inQuietHours, nextReminder } from "./ReminderScreen";
import { summarySentences } from "./SummaryScreen";

const NOON = new Date(2026, 10, 29, 12, 0, 0).getTime();

function task(id: string, dueAt: number | null, doneAt: number | null = null, owner: string | null = null): Task {
  return { id, title: id, owner, dueAt, doneAt, createdAt: 0, repeat: "none" };
}

describe("morning summary", () => {
  it("says nothing is due when the day is clear", () => {
    const lines = summarySentences([], 0, "Papa", new Date(NOON));
    expect(lines).toEqual(["Good afternoon, Papa.", "Nothing is due today."]);
  });

  it("lists today's tasks and counts the undated ones", () => {
    const today = [task("Buy milk", NOON + 3600_000, null, "Rohan")];
    const lines = summarySentences(today, 2, "", new Date(NOON));
    expect(lines[1]).toBe("You have 1 thing today.");
    expect(lines[2]).toContain("Buy milk, Rohan");
    expect(lines[3]).toBe("2 tasks have no time yet.");
  });
});

describe("reminder choice", () => {
  it("picks the soonest open task", () => {
    const next = nextReminder([task("later", NOON + 7200_000), task("sooner", NOON + 600_000)], NOON);
    expect(next?.id).toBe("sooner");
  });

  it("ignores finished tasks and tasks with no time", () => {
    expect(nextReminder([task("done", NOON + 1000, NOON), task("undated", null)], NOON)).toBeUndefined();
  });

  it("still reminds about a task up to an hour late", () => {
    expect(nextReminder([task("late", NOON - 30 * 60_000)], NOON)?.id).toBe("late");
    expect(nextReminder([task("long-late", NOON - 3 * 3600_000)], NOON)).toBeUndefined();
  });
});

describe("quiet hours", () => {
  const at = (hour: number, minute = 0) => new Date(2026, 10, 29, hour, minute);

  it("covers the night when the window runs past midnight", () => {
    expect(inQuietHours(at(23), "22:00", "07:00")).toBe(true);
    expect(inQuietHours(at(6, 30), "22:00", "07:00")).toBe(true);
    expect(inQuietHours(at(12), "22:00", "07:00")).toBe(false);
    expect(inQuietHours(at(7), "22:00", "07:00")).toBe(false);
  });

  it("covers a daytime window too", () => {
    expect(inQuietHours(at(13), "12:00", "14:00")).toBe(true);
    expect(inQuietHours(at(14), "12:00", "14:00")).toBe(false);
  });
});

describe("names typed during onboarding", () => {
  it("splits a sentence into names", () => {
    expect(namesFrom("Papa, Mum, Aarav and Meera")).toEqual(["Papa", "Mum", "Aarav", "Meera"]);
  });

  it("drops filler words and punctuation", () => {
    expect(namesFrom("I'm Anita. My husband Raj.")).toEqual(["Anita", "Raj"]);
  });

  it("keeps nothing when the text is empty", () => {
    expect(namesFrom("   ")).toEqual([]);
  });
});
