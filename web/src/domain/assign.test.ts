import { describe, expect, it } from "vitest";
import { clearlyLightest, leastBusyMember, openCounts, unassignedOpen, usualOwner } from "./assign";
import type { Task } from "./task";

function task(id: string, owner: string | null, doneAt: number | null = null, createdAt = 0): Task {
  return { id, title: id, owner, dueAt: null, doneAt, createdAt, repeat: "none" };
}

describe("assignment", () => {
  const members = ["Papa", "Mum", "Rohan"];

  it("counts only open tasks for each member", () => {
    const counts = openCounts([task("a", "Papa"), task("b", "Papa", 5), task("c", "Mum")], members);
    expect(counts.get("Papa")).toBe(1);
    expect(counts.get("Mum")).toBe(1);
    expect(counts.get("Rohan")).toBe(0);
  });

  it("suggests the person with the lightest load", () => {
    const tasks = [task("a", "Papa"), task("b", "Papa"), task("c", "Mum")];
    expect(leastBusyMember(tasks, members)).toBe("Rohan");
  });

  it("breaks ties by the order the family is listed", () => {
    expect(leastBusyMember([], members)).toBe("Papa");
  });

  it("suggests nobody when there are no members", () => {
    expect(leastBusyMember([], [])).toBeNull();
  });

  it("finds who usually does a task like this one", () => {
    const history: Task[] = [
      { id: "1", title: "Pay the gas bill", owner: "Mum", dueAt: null, doneAt: 5, createdAt: 1, repeat: "none" },
      { id: "2", title: "Buy milk", owner: "Rohan", dueAt: null, doneAt: null, createdAt: 2, repeat: "none" },
    ];
    expect(usualOwner("Pay the electricity bill", history)).toBe("Mum");
    expect(usualOwner("Buy milk and bread", history)).toBe("Rohan");
  });

  it("knows nobody for a task never done before", () => {
    const history: Task[] = [{ id: "1", title: "Buy milk", owner: "Rohan", dueAt: null, doneAt: null, createdAt: 1, repeat: "none" }];
    expect(usualOwner("Fix the fan", history)).toBeNull();
    expect(usualOwner("Buy milk", history, "1")).toBeNull();
  });

  it("lists unassigned open tasks, newest first", () => {
    const tasks = [task("old", null, null, 1), task("new", null, null, 9), task("owned", "Mum"), task("finished", null, 3)];
    expect(unassignedOpen(tasks).map((t) => t.id)).toEqual(["new", "old"]);
  });
});

describe("clearlyLightest", () => {
  const NOW = new Date(2026, 10, 30, 10, 0);
  const today = new Date(2026, 10, 30, 18, 0).getTime();
  const owned = (id: string, owner: string): Task => ({ id, title: id, owner, dueAt: today, doneAt: null, createdAt: 0, repeat: "none" });

  it("picks the one person with the fewest things on the day", () => {
    expect(clearlyLightest([owned("a", "Papa"), owned("b", "Mum")], ["Papa", "Mum", "Rohan"], NOW, today)).toBe("Rohan");
  });

  it("cannot tell on a tie", () => {
    expect(clearlyLightest([], ["Papa", "Mum"], NOW, today)).toBeNull();
    expect(clearlyLightest([owned("a", "Papa")], ["Papa", "Mum", "Rohan"], NOW, null)).toBeNull();
  });
});
