import { describe, expect, it } from "vitest";
import { leastBusyMember, openCounts, unassignedOpen } from "./assign";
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

  it("lists unassigned open tasks, newest first", () => {
    const tasks = [task("old", null, null, 1), task("new", null, null, 9), task("owned", "Mum"), task("finished", null, 3)];
    expect(unassignedOpen(tasks).map((t) => t.id)).toEqual(["new", "old"]);
  });
});
