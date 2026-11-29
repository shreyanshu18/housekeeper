import { test } from "node:test";
import assert from "node:assert/strict";
import { parseTask } from "./parseTask.ts";
import { formatDue } from "./format.ts";

// Thursday 26 Nov 2026, 10:00 local time.
const NOW = new Date(2026, 10, 25 + 1, 10, 0, 0);

function at(day: number, hour: number, minute = 0): number {
  return new Date(2026, 10, day, hour, minute, 0).getTime();
}

test("returns null for empty or title-less input", () => {
  assert.equal(parseTask("   ", { now: NOW }), null);
  assert.equal(parseTask("tomorrow", { now: NOW }), null);
  assert.equal(parseTask("remind me to", { now: NOW }), null);
});

test("plain sentence becomes a title with no due time", () => {
  assert.deepEqual(parseTask("buy milk", { now: NOW }), {
    title: "Buy milk",
    owner: null,
    dueAt: null,
  });
});

test("tomorrow with a clock time", () => {
  assert.deepEqual(parseTask("Buy milk tomorrow at 7pm", { now: NOW }), {
    title: "Buy milk",
    owner: null,
    dueAt: at(27, 19),
  });
});

test("day only defaults to 9 AM", () => {
  assert.equal(parseTask("pay bill tomorrow", { now: NOW })?.dueAt, at(27, 9));
});

test("part of day maps to a fixed hour", () => {
  assert.equal(parseTask("call Dadi this evening", { now: NOW })?.dueAt, at(26, 19));
  assert.equal(parseTask("walk tomorrow morning", { now: NOW })?.dueAt, at(27, 9));
});

test("bare hour between 1 and 8 reads as evening", () => {
  assert.equal(parseTask("medicine at 7", { now: NOW })?.dueAt, at(26, 19));
});

test("bare hour 9 to 11 reads as morning", () => {
  assert.equal(parseTask("gym at 11:30", { now: NOW })?.dueAt, at(26, 11, 30));
  // 9:30 has already passed at 10:00, so it rolls to tomorrow morning.
  assert.equal(parseTask("gym at 9:30", { now: NOW })?.dueAt, at(27, 9, 30));
});

test("a time already passed today moves to tomorrow", () => {
  assert.equal(parseTask("take out bins at 8am", { now: NOW })?.dueAt, at(27, 8));
});

test("12am and 12pm are handled", () => {
  assert.equal(parseTask("check at 12pm", { now: NOW })?.dueAt, at(26, 12));
  // Midnight has passed today, so it rolls to tomorrow.
  assert.equal(parseTask("check 12am", { now: NOW })?.dueAt, at(27, 0));
});

test("weekday names resolve to the next occurrence", () => {
  // Thursday today, so Friday is the next day.
  assert.equal(parseTask("submit form friday", { now: NOW })?.dueAt, at(27, 9));
  // Monday is four days ahead.
  assert.equal(parseTask("pay rent monday", { now: NOW })?.dueAt, at(30, 9));
  // Naming today's weekday means next week.
  assert.equal(parseTask("bins thursday", { now: NOW })?.dueAt, new Date(2026, 11, 3, 9).getTime());
});

test("owner is taken only from known names", () => {
  const parsed = parseTask("Buy milk for Papa tomorrow at 7pm", {
    now: NOW,
    knownNames: ["Papa", "Mum"],
  });
  assert.deepEqual(parsed, {
    title: "Buy milk",
    owner: "Papa",
    dueAt: at(27, 19),
  });
});

test("unknown names are not treated as owners", () => {
  const parsed = parseTask("Buy dinner for Papa", { now: NOW, knownNames: ["Mum"] });
  assert.equal(parsed?.owner, null);
  assert.equal(parsed?.title, "Buy dinner for Papa");
});

test("leading filler words are removed from the title", () => {
  assert.equal(parseTask("Please remind me to call the plumber", { now: NOW })?.title, "Call the plumber");
});

test("dangling prepositions left after removing a date are dropped", () => {
  assert.equal(parseTask("Pay the electricity bill on monday", { now: NOW })?.title, "Pay the electricity bill");
});

test("formatDue labels today, tomorrow and later days", () => {
  assert.equal(formatDue(at(26, 19), NOW), "Today, 7:00 PM");
  assert.equal(formatDue(at(27, 9), NOW), "Tomorrow, 9:00 AM");
  assert.equal(formatDue(at(28, 12, 5), NOW), "Sat 28 Nov, 12:05 PM");
});
