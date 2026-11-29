import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import GeneratedWeek from "../design/generated/Week";
import { addDays, dayKey, firstClash, tasksForDay } from "../domain/day";
import { formatClock } from "../domain/format";
import type { Task } from "../domain/task";
import { useTasks } from "../store/tasks";
import { DesignTaskCard, GoldNote } from "./designBits";

const WEEKDAY_LETTER = ["S", "M", "T", "W", "T", "F", "S"];
const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function dateOf(key: string): Date {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function whenLabel(task: Task): string {
  if (task.dueAt === null) {
    return "No time set";
  }
  const due = new Date(task.dueAt);
  return `${WEEKDAY_SHORT[due.getDay()]}, ${formatClock(due)}`;
}

function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/**
 * The design's Week view (C11): seven days with a dot for each thing, the chosen day's
 * tasks, and a warning when one person has two things at the same time. Asking "What's
 * on Thursday?" by voice opens here on that day.
 */
export default function WeekScreen() {
  const [params] = useSearchParams();
  const { tasks, toggleDone } = useTasks();
  const [now] = useState(() => new Date());
  const [picked, setPicked] = useState<string | null>(null);
  const today = dayKey(now);
  const requested = params.get("day");
  const selected = picked ?? (requested !== null && DAY_PATTERN.test(requested) ? requested : today);
  // Seven days from today, or from the asked-for day when it is further away.
  const start = selected >= today && selected <= addDays(today, 6) ? today : selected;
  const days = Array.from({ length: 7 }, (_, index) => addDays(start, index));
  const dayTasks = tasksForDay(tasks, selected, now).sort((a, b) => (a.dueAt ?? Infinity) - (b.dueAt ?? Infinity));
  const clash = firstClash(dayTasks);

  return (
    <GeneratedWeek
      slots={{
        "week-days": (
          <>
            {days.map((key) => {
              const isSelected = key === selected;
              const count = tasksForDay(tasks, key, now).filter((task) => task.doneAt === null).length;
              const date = dateOf(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPicked(key)}
                  aria-pressed={isSelected}
                  aria-label={`${WEEKDAY_SHORT[date.getDay()]} ${date.getDate()}, ${count} ${count === 1 ? "thing" : "things"}`}
                  style={{
                    flex: 1,
                    height: "76px",
                    borderRadius: "16px",
                    border: 0,
                    padding: 0,
                    background: isSelected ? "#14284B" : "#fff",
                    color: isSelected ? "#fff" : "#0F1B33",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    fontSize: "12px",
                    fontWeight: 700,
                    fontFamily: "inherit",
                    lineHeight: "16px",
                    cursor: "pointer",
                    boxShadow: isSelected ? "none" : "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
                  }}
                >
                  <span style={{ opacity: 0.8 }}>{WEEKDAY_LETTER[date.getDay()]}</span>
                  <span style={{ fontSize: "20px", fontWeight: 800, lineHeight: "26px" }}>{date.getDate()}</span>
                  <span style={{ display: "flex", gap: "4px", height: "5px" }}>
                    {Array.from({ length: Math.min(count, 3) }, (_, index) => (
                      <span key={index} style={{ width: "5px", height: "5px", borderRadius: "3px", background: isSelected ? "#F0B94D" : "#25488A" }} />
                    ))}
                  </span>
                </button>
              );
            })}
          </>
        ),
        "week-list": (
          <>
            {clash !== null ? (
              <GoldNote
                icon={
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0F1B33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l10 18H2z" />
                    <path d="M12 10v5M12 18h.01" />
                  </svg>
                }
                title={`${clash.owner} has ${clash.tasks.length === 2 ? "two" : clash.tasks.length} things at ${formatClock(new Date(clash.dueAt))}`}
                line={`Say "move the ${lowerFirst(clash.tasks[clash.tasks.length - 1].title)}" to fix it.`}
              />
            ) : null}
            {dayTasks.length === 0 ? (
              <div style={{ fontSize: "16px", lineHeight: "24px", color: "#5B6579", padding: "12px 4px" }}>Nothing on this day.</div>
            ) : (
              dayTasks.map((task) => <DesignTaskCard key={task.id} task={task} when={whenLabel(task)} onToggle={() => toggleDone(task.id)} />)
            )}
          </>
        ),
      }}
    />
  );
}
