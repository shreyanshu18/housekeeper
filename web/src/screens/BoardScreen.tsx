import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import GeneratedBoard from "../design/generated/Board";
import { colors, shadows } from "../design/tokens";
import { CheckIcon, ClockIcon } from "../components/icons";
import { addDays, dayKey, dayLabel, monthLabel, tasksForDay, weekDays } from "../domain/day";
import { formatClock, formatDue } from "../domain/format";
import type { Task } from "../domain/task";
import { listNames, ownerInitial, ownerTone } from "../domain/owners";
import { leastBusyMember, unassignedOpen } from "../domain/assign";
import { dueSoon, inQuietHours } from "../domain/reminders";
import { GoldNote, SparkleIcon } from "./designBits";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";

/** "sharma_family" -> "Sharma family" */
function displayName(username: string): string {
  const words = username.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function greeting(now: Date): string {
  const hour = now.getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

/** Open tasks soonest first, then tasks without a time, then completed tasks. */
function sortForBoard(tasks: readonly Task[]): Task[] {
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

function sameDay(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}

function dueLabel(task: Task, now: Date): string {
  if (task.dueAt === null) {
    return "No time set";
  }
  const due = new Date(task.dueAt);
  return sameDay(due, now) ? formatClock(due) : formatDue(task.dueAt, now);
}

function TaskCard({ task, now, onToggle }: { readonly task: Task; readonly now: Date; readonly onToggle: () => void }) {
  const tone = ownerTone(task.owner);
  const done = task.doneAt !== null;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px",
        marginBottom: "10px",
        background: "#fff",
        borderRadius: "24px",
        boxShadow: shadows.card,
      }}
    >
      <div
        style={{
          width: "40px",
          height: "40px",
          borderRadius: "20px",
          background: tone.background,
          color: tone.text,
          fontSize: "14px",
          fontWeight: "800",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: "none",
          lineHeight: "20px",
        }}
      >
        {ownerInitial(task.owner)}
      </div>
      <Link
        to={`/task?id=${encodeURIComponent(task.id)}`}
        style={{ flex: "1", minWidth: 0, textDecoration: "none", color: "inherit" }}
      >
        <div
          style={{
            fontSize: "16px",
            lineHeight: "24px",
            fontWeight: "700",
            color: done ? colors.muted : colors.ink,
            textDecoration: done ? "line-through" : "none",
          }}
        >
          {task.title}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "4px",
            fontSize: "14px",
            color: colors.muted,
            fontWeight: "500",
            lineHeight: "20px",
          }}
        >
          <ClockIcon size={16} color={colors.muted} />
          {dueLabel(task, now)}
        </div>
      </Link>
      <button
        type="button"
        aria-label={`Mark ${task.title} ${done ? "not done" : "done"}`}
        aria-pressed={done}
        onClick={onToggle}
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "22px",
          border: `2px solid ${done ? colors.success : colors.hairline}`,
          background: done ? colors.successSoft : "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          flex: "none",
        }}
      >
        <CheckIcon size={20} color={done ? colors.success : colors.muted} />
      </button>
    </div>
  );
}

type Scope = "everyone" | "mine";

const emptyNote = { fontSize: "16px", lineHeight: "24px", color: colors.muted, padding: "24px 4px" } as const;

/** The Everyone / Mine switch from the design, now working. */
function ScopeSwitch({ value, onChange }: { readonly value: Scope; readonly onChange: (next: Scope) => void }) {
  const option = (scope: Scope, label: string) => {
    const active = value === scope;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => onChange(scope)}
        style={{
          height: "38px",
          padding: "0 16px",
          borderRadius: "19px",
          border: 0,
          background: active ? "#fff" : "transparent",
          color: active ? colors.ink : colors.muted,
          fontSize: "14px",
          fontWeight: active ? 800 : 700,
          lineHeight: "20px",
          boxShadow: active ? shadows.card : "none",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        {label}
      </button>
    );
  };
  return (
    <>
      {option("everyone", "Everyone")}
      {option("mine", "Mine")}
    </>
  );
}

/** A small note kept on this phone; reading or writing it never breaks the board. */
function readNote(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeNote(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Private windows may refuse storage; the reminder may then show again, which is harmless.
  }
}

/** How long, in seconds, the saved bar offers Undo on the board after a save. */
const UNDO_SECONDS = 10;

const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** The design's round arrow buttons in the week calendar. */
const weekArrow = {
  width: "32px",
  height: "32px",
  borderRadius: "16px",
  border: 0,
  padding: 0,
  background: "#EEF2FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#0F1B33",
  fontSize: "18px",
  fontWeight: 700,
  lineHeight: 1,
  fontFamily: "inherit",
  cursor: "pointer",
} as const;

/**
 * The design's week calendar under the day's summary. Arrows move a week, a tap on a day
 * selects it, and a tap on the month opens a date picker to jump anywhere.
 */
function WeekStrip({
  day,
  today,
  hasTasks,
  onChange,
}: {
  readonly day: string;
  readonly today: string;
  readonly hasTasks: (key: string) => boolean;
  readonly onChange: (key: string) => void;
}) {
  const days = weekDays(day);

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
        <button type="button" aria-label="Previous week" onClick={() => onChange(addDays(day, -7))} style={weekArrow}>
          ‹
        </button>
        <Link
          to={`/week?day=${day}`}
          aria-label={`${monthLabel(days)}. Open the week view`}
          style={{ fontSize: "14px", fontWeight: 800, lineHeight: "20px", color: "#0F1B33", textDecoration: "none" }}
        >
          {monthLabel(days)}
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          {days.includes(today) ? null : (
            <button type="button" onClick={() => onChange(today)} style={{ ...weekArrow, width: "auto", padding: "0 10px", fontSize: "12px", fontWeight: 800 }}>
              Today
            </button>
          )}
          <button type="button" aria-label="Next week" onClick={() => onChange(addDays(day, 7))} style={weekArrow}>
            ›
          </button>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {days.map((key, index) => {
          const selected = key === day;
          const isToday = key === today;
          const dayNumber = Number(key.slice(8));
          return (
            <button
              key={key}
              type="button"
              onClick={() => onChange(key)}
              aria-pressed={selected}
              aria-current={isToday ? "date" : undefined}
              aria-label={`${WEEKDAY_SHORT[index]} ${dayNumber}${isToday ? ", today" : ""}${hasTasks(key) ? ", has tasks" : ""}`}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", border: 0, background: "transparent", padding: 0, fontFamily: "inherit", cursor: "pointer" }}
            >
              <span style={{ fontSize: "12px", lineHeight: "16px", color: "#5B6579", fontWeight: 600 }}>{WEEKDAY_SHORT[index]}</span>
              <span
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "15px",
                  fontWeight: selected || isToday ? 800 : 700,
                  background: selected ? "#14284B" : "transparent",
                  color: selected ? "#fff" : isToday ? "#25488A" : "#0F1B33",
                }}
              >
                {dayNumber}
              </span>
              <span style={{ width: "6px", height: "6px", borderRadius: "3px", background: hasTasks(key) ? "#F0B94D" : "transparent" }} />
            </button>
          );
        })}
      </div>
    </>
  );
}

/** The design's Board, with live tasks, progress and greeting. */
export default function BoardScreen() {
  const { tasks, toggleDone, me, setMe, members, lastSavedIds, lastSavedAt, undoLastSaved, prefs } = useTasks();
  const { session } = useAuth();
  const navigate = useNavigate();
  const username = session?.username ?? null;
  // A save from the voice or typing screen can be undone here for a short time.
  // A save from the last minute (answering the one question can take a while) gets the
  // full countdown here; older saves, and anything before a reload, do not bring the bar back.
  const [secondsLeft, setSecondsLeft] = useState(() =>
    lastSavedAt !== null && lastSavedIds.length > 0 && Date.now() - lastSavedAt < 60_000 ? UNDO_SECONDS : 0,
  );
  useEffect(() => {
    if (secondsLeft <= 0) {
      return undefined;
    }
    const timer = window.setTimeout(() => setSecondsLeft((left) => left - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);
  const undoOpen = secondsLeft > 0;

  // The app speaks first: a reminder when something is due within 15 minutes, and the
  // morning summary the first time the Board opens each morning. Not while Undo is offered.
  useEffect(() => {
    if (username === null || undoOpen) {
      return undefined;
    }
    const check = () => {
      const now = new Date();
      if (prefs.remindersOn && !inQuietHours(now, prefs.quietFrom, prefs.quietTo)) {
        const remindedKey = `housekeeper.reminded.${username}`;
        const reminded = new Set((readNote(remindedKey) ?? "").split(",").filter(Boolean));
        // On each person's phone: their own tasks, and ones nobody has yet.
        const mineOrOpen = me === null ? tasks : tasks.filter((task) => task.owner === me || task.owner === null);
        const due = dueSoon(mineOrOpen, now.getTime(), 15).find((task) => !reminded.has(task.id));
        if (due !== undefined) {
          writeNote(remindedKey, [...reminded, due.id].slice(-50).join(","));
          navigate(`/reminder?id=${encodeURIComponent(due.id)}`);
          return;
        }
      }
      if (prefs.morningSummaryOn && now.getHours() >= 5 && now.getHours() < 12) {
        const summaryKey = `housekeeper.summary.${username}`;
        if (readNote(summaryKey) !== dayKey(now)) {
          writeNote(summaryKey, dayKey(now));
          navigate("/summary");
        }
      }
    };
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, [username, undoOpen, tasks, prefs, navigate, me]);
  const savedOwners = [
    ...new Set(
      tasks
        .filter((task) => lastSavedIds.includes(task.id))
        .map((task) => task.owner)
        .filter((owner): owner is string => owner !== null),
    ),
  ];
  // Until the person picks a scope, show their own tasks once they have chosen who they are.
  const [chosenScope, setScope] = useState<Scope | null>(null);
  const scope: Scope = chosenScope ?? (me !== null ? "mine" : "everyone");
  // The day shown on the board. Starts on today; the day bar moves it.
  const [chosenDay, setChosenDay] = useState<string | null>(null);
  const unassigned = tasks.filter((task) => task.doneAt === null && task.owner === null).length;
  // The family's name is the account that made it, the same on every member's phone.
  const householdName = displayName(prefs.familyName ?? session?.username ?? "");
  const now = new Date();
  const today = dayKey(now);
  const day = chosenDay ?? today;
  const dayTasks = sortForBoard(tasksForDay(tasks, day, now));
  const shown = scope === "mine" && me !== null ? dayTasks.filter((task) => task.owner === me) : dayTasks;
  // The design's suggestion card: a task nobody has, offered to the person with the lightest day.
  const waiting = unassignedOpen(tasks)[0];
  const lightest = waiting !== undefined ? leastBusyMember(tasks, members) : null;
  const suggestion = waiting !== undefined && lightest !== null ? { task: waiting, person: lightest } : null;
  // The calendar's dots follow the Everyone / Mine choice.
  const scopedTasks = scope === "mine" && me !== null ? tasks.filter((task) => task.owner === me) : tasks;
  const total = dayTasks.length;
  const doneCount = dayTasks.filter((task) => task.doneAt !== null).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  return (
    <>
    <GeneratedBoard
      slots={{
        scope: <ScopeSwitch value={scope} onChange={setScope} />,
        greeting: me !== null ? `${greeting(now)}, ${me}` : greeting(now),
        "family-name": (
          <Link to="/settings" style={{ color: "inherit", textDecoration: "none" }}>
            {householdName}
          </Link>
        ),
        "day-label": dayLabel(day, now),
        "week-strip": (
          <WeekStrip
            day={day}
            today={today}
            hasTasks={(key) => tasksForDay(scopedTasks, key, now).some((task) => task.doneAt === null)}
            onChange={setChosenDay}
          />
        ),
        "progress-title": total === 0 ? "Nothing planned" : `${doneCount} of ${total} done`,
        "hero-note":
          unassigned === 0 ? (
            <>
              Everything has
              <br />
              an owner
            </>
          ) : (
            <>
              {unassigned} without
              <br />
              an owner
            </>
          ),
        "progress-track": (
          <div
            style={{
              width: `${percent}%`,
              height: "8px",
              borderRadius: "4px",
              background: colors.gold,
              transition: "width 300ms ease",
            }}
          />
        ),
        "task-list": (
          <>
            {me === null && members.length > 0 ? (
              <div style={{ background: "#fff", borderRadius: "24px", boxShadow: shadows.card, padding: "16px", marginBottom: "12px" }}>
                <div style={{ fontSize: "16px", fontWeight: 800, lineHeight: "24px" }}>Who are you?</div>
                <div style={{ fontSize: "14px", lineHeight: "20px", color: colors.muted, marginBottom: "12px" }}>
                  Pick your name. Mine will then show only your tasks.
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {members.map((member) => (
                    <button
                      key={member}
                      type="button"
                      onClick={() => setMe(member)}
                      style={{ height: "38px", padding: "0 14px", borderRadius: "19px", border: `1px solid ${colors.hairline}`, background: "#fff", color: colors.ink, fontSize: "14px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
                    >
                      {member}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {suggestion !== null ? (
              <Link to="/suggestion" style={{ display: "block", textDecoration: "none" }}>
                <GoldNote
                  icon={<SparkleIcon />}
                  title={`"${suggestion.task.title}" has no owner`}
                  line={`Give it to ${suggestion.person}? Tap to decide.`}
                />
              </Link>
            ) : null}
            {scope === "mine" && me === null ? (
              <div style={emptyNote}>Pick your name above to see your tasks.</div>
            ) : shown.length === 0 ? (
              <div style={emptyNote}>
                {scope === "mine"
                  ? `Nothing assigned to ${me} on this day.`
                  : day === today
                    ? "Nothing to do. Tap the microphone to add a task."
                    : "Nothing planned for this day."}
              </div>
            ) : (
              shown.map((task) => (
                <TaskCard key={task.id} task={task} now={now} onToggle={() => toggleDone(task.id)} />
              ))
            )}
          </>
        ),
      }}
    />
    {undoOpen && lastSavedIds.length > 0 ? (
      <div
        role="status"
        style={{
          position: "fixed",
          left: "50%",
          transform: "translateX(-50%)",
          bottom: "104px",
          width: "min(calc(100vw - 40px), 350px)",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "8px 12px 8px 16px",
          borderRadius: "24px",
          background: "#0F1B33",
          color: "#fff",
          boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)",
          zIndex: 10,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "14px", lineHeight: "20px", fontWeight: 800 }}>
            {lastSavedIds.length === 1 ? "Saved 1 task" : `Saved ${lastSavedIds.length} tasks`}
          </div>
          <div style={{ fontSize: "14px", lineHeight: "20px", opacity: 0.8 }}>
            {savedOwners.length > 0 ? `For ${listNames(savedOwners)} · undo in ${secondsLeft} s` : `Undo in ${secondsLeft} s`}
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            undoLastSaved();
            setSecondsLeft(0);
          }}
          style={{ height: "44px", padding: "0 16px", borderRadius: "22px", border: 0, background: "#F0B94D", color: "#0F1B33", fontSize: "14px", fontWeight: 800, fontFamily: "inherit", cursor: "pointer", lineHeight: "20px" }}
        >
          Undo
        </button>
      </div>
    ) : null}
    </>
  );
}

