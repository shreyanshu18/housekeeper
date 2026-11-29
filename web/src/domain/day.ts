import type { Task } from "./task";

/**
 * Days on the board. A day is a local calendar date written as "YYYY-MM-DD", which sorts
 * and compares as plain text. Everything here is pure, so it is tested without a clock.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function dayKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Moves a day by a number of days, across months and years. */
export function addDays(key: string, delta: number): string {
  const [year, month, day] = key.split("-").map(Number);
  return dayKey(new Date(year, month - 1, day + delta));
}

/** "Today", "Yesterday", "Tomorrow", or a short date such as "Mon 30 Nov". */
export function dayLabel(key: string, now: Date): string {
  const today = dayKey(now);
  if (key === today) {
    return "Today";
  }
  if (key === addDays(today, -1)) {
    return "Yesterday";
  }
  if (key === addDays(today, 1)) {
    return "Tomorrow";
  }
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return `${WEEKDAYS[date.getDay()]} ${day} ${MONTHS[month - 1]}`;
}

/**
 * The tasks on a day. A task with a time shows on its day. A task with no time shows
 * on today. Open tasks from earlier days stay on today until they are done.
 */
export function tasksForDay(tasks: readonly Task[], key: string, now: Date): Task[] {
  const today = dayKey(now);
  return tasks.filter((task) => {
    if (task.dueAt === null) {
      return key === today;
    }
    const due = dayKey(new Date(task.dueAt));
    if (due === key) {
      return true;
    }
    return key === today && task.doneAt === null && due < today;
  });
}
