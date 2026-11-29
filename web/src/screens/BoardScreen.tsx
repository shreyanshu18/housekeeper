import { Link } from "react-router-dom";
import GeneratedBoard from "../design/generated/Board";
import { colors, shadows } from "../design/tokens";
import { CheckIcon, ClockIcon } from "../components/icons";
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

/** The design's Board, with live tasks, progress and greeting. */
export default function BoardScreen() {
  const { tasks, toggleDone } = useTasks();
  const { session } = useAuth();
  const unassigned = tasks.filter((task) => task.doneAt === null && task.owner === null).length;
  const householdName = session ? displayName(session.username) : "";
  const now = new Date();
  const sorted = sortForBoard(tasks);
  const total = tasks.length;
  const doneCount = tasks.filter((task) => task.doneAt !== null).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);

  return (
    <GeneratedBoard
      slots={{
        greeting: greeting(now),
        "family-name": (
          <Link to="/account" style={{ color: "inherit", textDecoration: "none" }}>
            {householdName}
          </Link>
        ),
        "progress-title": `${doneCount} of ${total} done`,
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
        "task-list":
          sorted.length === 0 ? (
            <div style={{ fontSize: "16px", lineHeight: "24px", color: colors.muted, padding: "24px 4px" }}>
              Nothing to do. Tap the microphone to add a task.
            </div>
          ) : (
            sorted.map((task) => (
              <TaskCard key={task.id} task={task} now={now} onToggle={() => toggleDone(task.id)} />
            ))
          ),
      }}
    />
  );
}

