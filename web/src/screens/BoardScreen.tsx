import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GeneratedBoard from "../design/generated/Board";
import { colors, shadows } from "../design/tokens";
import { CheckIcon, ClockIcon } from "../components/icons";
import { addDays, dayKey, dayLabel, tasksForDay } from "../domain/day";
import { formatClock, formatDue } from "../domain/format";
import type { Task } from "../domain/task";
import { ownerInitial, ownerTone } from "../domain/owners";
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

/** How long the Undo bar stays on the board after a save. */
const UNDO_ON_BOARD_MS = 10_000;

const dayControl = {
  height: "40px",
  minWidth: "40px",
  borderRadius: "20px",
  border: `1px solid ${colors.hairline}`,
  background: "#fff",
  color: colors.ink,
  fontSize: "18px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
} as const;

/** Moves between days, and jumps to any date with the calendar. */
function DayBar({ day, today, onChange }: { readonly day: string; readonly today: string; readonly onChange: (key: string) => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
      <button type="button" aria-label="Previous day" onClick={() => onChange(addDays(day, -1))} style={dayControl}>
        ‹
      </button>
      <input
        type="date"
        aria-label="Choose a date"
        value={day}
        onChange={(event) => {
          if (event.target.value) {
            onChange(event.target.value);
          }
        }}
        style={{ flex: 1, minWidth: 0, height: "40px", borderRadius: "20px", border: `1px solid ${colors.hairline}`, padding: "0 12px", fontSize: "15px", fontFamily: "inherit", background: "#fff", color: colors.ink }}
      />
      <button type="button" aria-label="Next day" onClick={() => onChange(addDays(day, 1))} style={dayControl}>
        ›
      </button>
      {day !== today ? (
        <button type="button" onClick={() => onChange(today)} style={{ ...dayControl, width: "auto", padding: "0 12px", fontSize: "14px" }}>
          Today
        </button>
      ) : null}
    </div>
  );
}

/** The design's Board, with live tasks, progress and greeting. */
export default function BoardScreen() {
  const { tasks, toggleDone, me, setMe, members, lastSavedIds, undoLastSaved } = useTasks();
  const { session } = useAuth();
  // A save from the voice or typing screen can be undone here for a short time.
  const [undoOpen, setUndoOpen] = useState(lastSavedIds.length > 0);
  useEffect(() => {
    if (!undoOpen) {
      return undefined;
    }
    const timer = window.setTimeout(() => setUndoOpen(false), UNDO_ON_BOARD_MS);
    return () => window.clearTimeout(timer);
  }, [undoOpen]);
  // Until the person picks a scope, show their own tasks once they have chosen who they are.
  const [chosenScope, setScope] = useState<Scope | null>(null);
  const scope: Scope = chosenScope ?? (me !== null ? "mine" : "everyone");
  // The day shown on the board. Starts on today; the day bar moves it.
  const [chosenDay, setChosenDay] = useState<string | null>(null);
  const unassigned = tasks.filter((task) => task.doneAt === null && task.owner === null).length;
  const householdName = session ? displayName(session.username) : "";
  const now = new Date();
  const today = dayKey(now);
  const day = chosenDay ?? today;
  const dayTasks = sortForBoard(tasksForDay(tasks, day, now));
  const shown = scope === "mine" && me !== null ? dayTasks.filter((task) => task.owner === me) : dayTasks;
  const total = dayTasks.length;
  const doneCount = dayTasks.filter((task) => task.doneAt !== null).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  return (
    <>
    <GeneratedBoard
      slots={{
        scope: <ScopeSwitch value={scope} onChange={setScope} />,
        greeting: greeting(now),
        "family-name": (
          <Link to="/account" style={{ color: "inherit", textDecoration: "none" }}>
            {householdName}
          </Link>
        ),
        "day-label": dayLabel(day, now),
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
            <DayBar day={day} today={today} onChange={setChosenDay} />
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
          bottom: "96px",
          width: "min(92vw, 360px)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "12px 14px",
          borderRadius: "16px",
          background: colors.navy,
          color: "#fff",
          boxShadow: shadows.card,
          fontSize: "15px",
          zIndex: 10,
        }}
      >
        <span style={{ flex: 1 }}>{lastSavedIds.length === 1 ? "Saved a task." : `Saved ${lastSavedIds.length} tasks.`}</span>
        <button
          type="button"
          onClick={() => {
            undoLastSaved();
            setUndoOpen(false);
          }}
          style={{ border: 0, background: "transparent", color: colors.gold, fontSize: "15px", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}
        >
          Undo
        </button>
      </div>
    ) : null}
    </>
  );
}

