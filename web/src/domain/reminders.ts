import type { Task } from "./task";

const HOUR_MS = 60 * 60 * 1000;

/** The task that most needs a reminder now: the soonest open one, counting up to an hour late. */
export function nextReminder(tasks: readonly Task[], now: number): Task | undefined {
  return tasks
    .filter((task) => task.doneAt === null && task.dueAt !== null && task.dueAt >= now - HOUR_MS)
    .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0))[0];
}

/** Open tasks due within the next `minutes`, soonest first: the ones the app reminds about. */
export function dueSoon(tasks: readonly Task[], now: number, minutes: number): Task[] {
  return tasks
    .filter((task) => task.doneAt === null && task.dueAt !== null && task.dueAt > now && task.dueAt <= now + minutes * 60_000)
    .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0));
}

/** "22:00" -> minutes since midnight. */
function minutesOf(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

/** True when `date` falls in the quiet hours, which may run past midnight (22:00 to 07:00). */
export function inQuietHours(date: Date, from: string, until: string): boolean {
  const current = date.getHours() * 60 + date.getMinutes();
  const start = minutesOf(from);
  const end = minutesOf(until);
  return start <= end ? current >= start && current < end : current >= start || current < end;
}

/** "Leave in 15 minutes", "Due now", "10 minutes late". */
export function timingLine(dueAt: number, now: number): string {
  const minutes = Math.round((dueAt - now) / 60_000);
  if (minutes > 1) {
    return `Starts in ${minutes} minutes.`;
  }
  if (minutes >= -1) {
    return "Due now.";
  }
  return `${Math.abs(minutes)} minutes late.`;
}
