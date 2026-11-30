import { describe, expect, it } from "vitest";
import { findTask, parseCommand } from "./commands";
import { splitSentence } from "./split";
import type { Task } from "./task";

function task(id: string, title: string, doneAt: number | null = null): Task {
  return { id, title, owner: null, dueAt: null, doneAt, createdAt: 0, repeat: "none" };
}

const TASKS: Task[] = [
  task("meeting", "Rohan's parent meeting"),
  task("milk", "Buy milk"),
  task("medicine", "Dadi's medicine"),
  task("bill", "Pay the electricity bill", 1),
];

describe("splitSentence", () => {
  it("splits two tasks joined by a comma and 'and'", () => {
    expect(splitSentence("Remind Rohan to buy milk this evening, and Mum has Dadi's medicine at eight")).toEqual([
      "Remind Rohan to buy milk this evening",
      "Mum has Dadi's medicine at eight",
    ]);
  });

  it("keeps 'and' inside a single task", () => {
    expect(splitSentence("buy bread and butter")).toEqual(["buy bread and butter"]);
  });

  it("splits on sentence ends", () => {
    expect(splitSentence("Buy milk. Call the plumber.")).toEqual(["Buy milk", "Call the plumber."]);
  });
});

describe("findTask", () => {
  it("matches a task by the words in its title", () => {
    expect(findTask("the milk task", TASKS)?.id).toBe("milk");
    expect(findTask("dadi's medicine", TASKS)?.id).toBe("medicine");
  });

  it("returns nothing when no word matches", () => {
    expect(findTask("gardening", TASKS)).toBeUndefined();
  });
});

describe("parseCommand", () => {
  it("recognises a delete command for an open task", () => {
    const command = parseCommand("Delete the milk task", TASKS);
    expect(command).toEqual({ kind: "delete", task: TASKS[1] });
  });

  it("recognises a done command for an open task", () => {
    const command = parseCommand("mark the milk done", TASKS);
    expect(command).toEqual({ kind: "done", task: TASKS[1] });
  });

  it("does not match completed tasks", () => {
    expect(parseCommand("delete the electricity bill", TASKS)).toEqual({ kind: "none" });
  });

  it("gives a task to a named family member", () => {
    const command = parseCommand("give the milk to Mum", TASKS, ["Papa", "Mum"], "Papa");
    expect(command).toEqual({ kind: "assign", task: TASKS[1], owner: "Mum" });
  });

  it("gives a task to the speaker when they say me or myself", () => {
    expect(parseCommand("assign the milk to me", TASKS, ["Papa", "Mum"], "Rohan")).toEqual({
      kind: "assign",
      task: TASKS[1],
      owner: "Rohan",
    });
    expect(parseCommand("give the milk to myself", TASKS, ["Papa"], "Rohan")).toMatchObject({ owner: "Rohan" });
  });

  it("is unclear when the person named is not in the family", () => {
    expect(parseCommand("give the milk to Stranger", TASKS, ["Papa"], "Rohan")).toEqual({ kind: "unclear" });
  });

  it("assigns the task on screen when the person says 'this task'", () => {
    const command = parseCommand("Assign this task to Dadi", TASKS, ["Papa", "Dadi"], "Papa", { currentTaskId: "milk" });
    expect(command).toEqual({ kind: "assign", task: TASKS[1], owner: "Dadi" });
  });

  it("assigns the task just saved when there is no task on screen", () => {
    const command = parseCommand("Give it to Dadi", TASKS, ["Dadi"], null, { recentTaskIds: ["medicine"] });
    expect(command).toEqual({ kind: "assign", task: TASKS[2], owner: "Dadi" });
  });

  it("is unclear when 'this' has no task to point at", () => {
    expect(parseCommand("Assign this to Dadi", TASKS, ["Dadi"], null)).toEqual({ kind: "unclear" });
  });

  it("gives a task to Papa when told 'give it to dad'", () => {
    expect(parseCommand("Give it to dad", TASKS, ["Papa", "Mum"], null, { recentTaskIds: ["milk"] })).toEqual({ kind: "assign", task: TASKS[1], owner: "Papa" });
  });

  it("accepts a possessive name such as Dadi's", () => {
    expect(parseCommand("assign the milk to Dadi's", TASKS, ["Dadi"], null)).toMatchObject({ owner: "Dadi" });
  });

  it("moves a task to another day and keeps its time", () => {
    const now = new Date(2026, 10, 30, 10, 0);
    const timed = { ...TASKS[1], dueAt: new Date(2026, 10, 30, 19, 0).getTime() };
    const command = parseCommand("Move the milk to tomorrow", [timed], [], null, { now });
    expect(command).toEqual({ kind: "move", task: timed, dueAt: new Date(2026, 11, 1, 19, 0).getTime() });
  });

  it("changes the time of the task just saved and keeps its day", () => {
    const now = new Date(2026, 10, 30, 10, 0);
    const timed = { ...TASKS[1], dueAt: new Date(2026, 11, 1, 9, 0).getTime() };
    const command = parseCommand("Make it 7pm.", [timed], [], null, { now, recentTaskIds: ["milk"] });
    expect(command).toEqual({ kind: "move", task: timed, dueAt: new Date(2026, 11, 1, 19, 0).getTime() });
  });

  it("sets how often a task repeats", () => {
    expect(parseCommand("Make it monthly", TASKS, [], null, { recentTaskIds: ["bill"] })).toEqual({ kind: "unclear" });
    expect(parseCommand("Make it monthly", TASKS, [], null, { recentTaskIds: ["medicine"] })).toEqual({
      kind: "repeat",
      task: TASKS[2],
      repeat: "monthly",
    });
    expect(parseCommand("repeat the milk every week", TASKS)).toMatchObject({ kind: "repeat", repeat: "weekly" });
  });

  it("deletes or finishes the task on screen when told 'it'", () => {
    expect(parseCommand("Delete it", TASKS, [], null, { currentTaskId: "milk" })).toEqual({ kind: "delete", task: TASKS[1] });
    expect(parseCommand("Mark it done", TASKS, [], null, { currentTaskId: "milk" })).toEqual({ kind: "done", task: TASKS[1] });
  });

  it("does not take a sentence with no time for a move", () => {
    expect(parseCommand("Change the bulb to LED", TASKS)).toEqual({ kind: "none" });
  });

  it("opens a day when asked what is on it", () => {
    const now = new Date(2026, 10, 30, 10, 0);
    const command = parseCommand("What's on Thursday?", TASKS, [], null, { now });
    expect(command.kind).toBe("show");
    expect(command.kind === "show" ? new Date(command.at).toDateString() : "").toBe(new Date(2026, 11, 3).toDateString());
  });

  it("hears a family rule instead of moving the task", () => {
    expect(parseCommand("From now on, give the milk to Mum", TASKS, ["Papa", "Mum"])).toEqual({ kind: "rule", words: "milk", owner: "Mum" });
    expect(parseCommand("Stranger does the milk from now on", TASKS, ["Papa"])).toEqual({ kind: "unclear" });
  });

  it("treats other sentences as new tasks", () => {
    expect(parseCommand("Buy eggs tomorrow", TASKS)).toEqual({ kind: "none" });
  });
});
