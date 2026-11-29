import { describe, expect, it } from "vitest";
import { parseTask } from "./parseTask";
import { formatDue } from "./format";

// Thursday 26 Nov 2026, 10:00 local time.
const NOW = new Date(2026, 10, 26, 10, 0, 0);

function at(day: number, hour: number, minute = 0): number {
  return new Date(2026, 10, day, hour, minute, 0).getTime();
}

describe("parseTask", () => {
  it("understands everyday words for family members, such as dad and mummy", () => {
    const family = ["Papa", "Mum", "Rohan", "Dadi"];
    expect(parseTask("Tell dad to bring milk", { now: NOW, knownNames: family })).toMatchObject({ title: "Bring milk", owner: "Papa" });
    expect(parseTask("Remind my mom to call the plumber", { now: NOW, knownNames: family })).toMatchObject({ title: "Call the plumber", owner: "Mum" });
    expect(parseTask("Buy medicine for grandma", { now: NOW, knownNames: family })).toMatchObject({ title: "Buy medicine", owner: "Dadi" });
  });

  it("does not take a relation word for someone who is not in the family", () => {
    expect(parseTask("Tell dad to bring milk", { now: NOW, knownNames: ["Rohan"] })?.owner).toBeNull();
  });

  it("drops every word left dangling after the day and time are taken out", () => {
    const parsed = parseTask("Water the plants on Wednesday at 6pm", { now: NOW });
    expect(parsed?.title).toBe("Water the plants");
    expect(parsed?.dueAt).toBe(new Date(2026, 11, 2, 18, 0).getTime());
  });

  it("returns null for empty or title-less input", () => {
    expect(parseTask("   ", { now: NOW })).toBeNull();
    expect(parseTask("tomorrow", { now: NOW })).toBeNull();
    expect(parseTask("remind me to", { now: NOW })).toBeNull();
  });

  it("turns a plain sentence into a title with no due time", () => {
    expect(parseTask("buy milk", { now: NOW })).toEqual({ title: "Buy milk", owner: null, dueAt: null });
  });

  it("reads tomorrow with a clock time", () => {
    expect(parseTask("Buy milk tomorrow at 7pm", { now: NOW })).toEqual({
      title: "Buy milk",
      owner: null,
      dueAt: at(27, 19),
    });
  });

  it("defaults a day-only task to 9 AM", () => {
    expect(parseTask("pay bill tomorrow", { now: NOW })?.dueAt).toBe(at(27, 9));
  });

  it("maps part-of-day words to fixed hours", () => {
    expect(parseTask("call Dadi this evening", { now: NOW })?.dueAt).toBe(at(26, 19));
    expect(parseTask("walk tomorrow morning", { now: NOW })?.dueAt).toBe(at(27, 9));
  });

  it("reads a bare hour from 1 to 8 as evening", () => {
    expect(parseTask("medicine at 7", { now: NOW })?.dueAt).toBe(at(26, 19));
  });

  it("reads a bare hour from 9 to 11 as morning", () => {
    expect(parseTask("gym at 11:30", { now: NOW })?.dueAt).toBe(at(26, 11, 30));
    // 9:30 has already passed at 10:00, so it rolls to tomorrow morning.
    expect(parseTask("gym at 9:30", { now: NOW })?.dueAt).toBe(at(27, 9, 30));
  });

  it("moves a time that has already passed today to tomorrow", () => {
    expect(parseTask("take out bins at 8am", { now: NOW })?.dueAt).toBe(at(27, 8));
  });

  it("handles 12am and 12pm", () => {
    expect(parseTask("check at 12pm", { now: NOW })?.dueAt).toBe(at(26, 12));
    // Midnight has passed today, so it rolls to tomorrow.
    expect(parseTask("check 12am", { now: NOW })?.dueAt).toBe(at(27, 0));
  });

  it("resolves weekday names to the next occurrence", () => {
    // Thursday today, so Friday is the next day.
    expect(parseTask("submit form friday", { now: NOW })?.dueAt).toBe(at(27, 9));
    // Monday is four days ahead.
    expect(parseTask("pay rent monday", { now: NOW })?.dueAt).toBe(at(30, 9));
    // Naming today's weekday means next week.
    expect(parseTask("bins thursday", { now: NOW })?.dueAt).toBe(new Date(2026, 11, 3, 9).getTime());
  });

  it("takes the owner only from known names", () => {
    expect(parseTask("Buy milk for Papa tomorrow at 7pm", { now: NOW, knownNames: ["Papa", "Mum"] })).toEqual({
      title: "Buy milk",
      owner: "Papa",
      dueAt: at(27, 19),
    });
  });

  it("does not treat unknown names as owners", () => {
    const parsed = parseTask("Buy dinner for Papa", { now: NOW, knownNames: ["Mum"] });
    expect(parsed?.owner).toBeNull();
    expect(parsed?.title).toBe("Buy dinner for Papa");
  });

  it("assigns a known name in a 'remind NAME to' sentence", () => {
    expect(parseTask("Remind Rohan to buy milk this evening", { now: NOW, knownNames: ["Rohan", "Mum"] })).toEqual({
      title: "Buy milk",
      owner: "Rohan",
      dueAt: at(26, 19),
    });
  });

  it("assigns 'remind me to' tasks to the person speaking", () => {
    expect(parseTask("Remind me to call the plumber tomorrow", { now: NOW, me: "Papa" })).toEqual({
      title: "Call the plumber",
      owner: "Papa",
      dueAt: at(27, 9),
    });
  });

  it("assigns 'for me' to the person speaking, and leaves the owner empty without a name", () => {
    expect(parseTask("Buy milk for me", { now: NOW, me: "Rohan" })?.owner).toBe("Rohan");
    expect(parseTask("Buy milk for me", { now: NOW, me: null })?.owner).toBeNull();
  });

  it("removes filler words from the title", () => {
    expect(parseTask("Please remind me to call the plumber", { now: NOW })?.title).toBe("Call the plumber");
  });

  it("drops prepositions left dangling after removing a date", () => {
    expect(parseTask("Pay the electricity bill on monday", { now: NOW })?.title).toBe("Pay the electricity bill");
  });
});

describe("formatDue", () => {
  it("labels today, tomorrow and later days", () => {
    expect(formatDue(at(26, 19), NOW)).toBe("Today, 7:00 PM");
    expect(formatDue(at(27, 9), NOW)).toBe("Tomorrow, 9:00 AM");
    expect(formatDue(at(28, 12, 5), NOW)).toBe("Sat 28 Nov, 12:05 PM");
  });
});
