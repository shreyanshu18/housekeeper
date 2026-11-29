import { formatClock, formatDue } from "../../domain/format";
import type { Task } from "../../domain/task";

/** "sharma_family" -> "Sharma family" */
export function displayName(username: string): string {
  const words = username.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function greeting(now: Date): string {
  const hour = now.getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

/** Open tasks soonest first, then tasks without a time, then completed tasks. */
export function sortForBoard(tasks: readonly Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    if ((a.doneAt === null) !== (b.doneAt === null)) {
      return a.doneAt === null ? -1 : 1;
    }
    if (a.dueAt === null || b.dueAt === null) {
      return a.dueAt === null && b.dueAt !== null ? 1 : a.dueAt !== null && b.dueAt === null ? -1 : a.createdAt - b.createdAt;
    }
    return a.dueAt - b.dueAt;
  });
}

/** "4:00 PM" today, "Tomorrow, 9:00 PM" on other days, "No time set" without one. */
export function dueLabel(task: Task, now: Date): string {
  if (task.dueAt === null) {
    return "No time set";
  }
  const due = new Date(task.dueAt);
  return due.toDateString() === now.toDateString() ? formatClock(due) : formatDue(task.dueAt, now);
}

/** What the board can offer to undo when it opens: the newest save or delete from the last minute. */
export type UndoKind = "saved" | "deleted";

export function pickUndo(
  savedAt: number | null,
  savedCount: number,
  deletedAt: number | null,
  now: number,
  withinMs = 60_000,
): UndoKind | null {
  const saved = savedAt !== null && savedCount > 0 && now - savedAt < withinMs ? savedAt : null;
  const deleted = deletedAt !== null && now - deletedAt < withinMs ? deletedAt : null;
  if (saved === null && deleted === null) {
    return null;
  }
  return (deleted ?? 0) > (saved ?? 0) ? "deleted" : "saved";
}
