const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** "7:00 PM" for a clock time. */
export function formatClock(date: Date): string {
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const meridiem = hours24 < 12 ? "AM" : "PM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${minutes} ${meridiem}`;
}

/** "Today, 7:00 PM", "Tomorrow, 9:00 AM", or "Mon 1 Dec, 9:00 AM". */
export function formatDue(dueAt: number, now: Date): string {
  const due = new Date(dueAt);
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  let day: string;
  if (sameDay(due, now)) {
    day = "Today";
  } else if (sameDay(due, tomorrow)) {
    day = "Tomorrow";
  } else {
    day = `${WEEKDAY_SHORT[due.getDay()]} ${due.getDate()} ${MONTH_SHORT[due.getMonth()]}`;
  }
  return `${day}, ${formatClock(due)}`;
}
