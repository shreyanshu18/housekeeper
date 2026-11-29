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

  it("treats other sentences as new tasks", () => {
    expect(parseCommand("Buy eggs tomorrow", TASKS)).toEqual({ kind: "none" });
  });
});
