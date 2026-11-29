import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button, Card, Header, Lead, Page } from "../components/Ui";
import { colors } from "../design/tokens";
import { formatClock } from "../domain/format";
import type { Task } from "../domain/task";
import { useTasks } from "../store/tasks";

const HOUR_MS = 60 * 60 * 1000;

/** The task that most needs a reminder now: the soonest open one, counting up to an hour late. */
export function nextReminder(tasks: readonly Task[], now: number): Task | undefined {
  return tasks
    .filter((task) => task.doneAt === null && task.dueAt !== null && task.dueAt >= now - HOUR_MS)
    .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0))[0];
}

function timingLine(dueAt: number, now: number): string {
  const minutes = Math.round((dueAt - now) / 60_000);
  if (minutes > 1) {
    return `Starts in ${minutes} minutes`;
  }
  if (minutes >= -1) {
    return "Due now";
  }
  return `${Math.abs(minutes)} minutes late`;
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

/** A reminder for the next task, with real Done, Later and Reply actions. */
export default function ReminderScreen() {
  const navigate = useNavigate();
  const { tasks, prefs, toggleDone, setDue } = useTasks();
  // The time is read once when the screen opens, so the screen stays steady while it is shown.
  const [now] = useState(() => Date.now());
  const next = nextReminder(tasks, now);

  if (prefs.remindersOn && inQuietHours(new Date(now), prefs.quietFrom, prefs.quietTo)) {
    return (
      <Page>
        <Header title="Reminder" backTo="/board" />
        <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <Lead>It is quiet hours until {prefs.quietTo}. Reminders start again then.</Lead>
          <Button to="/board">Back to the board</Button>
        </div>
      </Page>
    );
  }

  if (!prefs.remindersOn) {
    return (
      <Page>
        <Header title="Reminder" backTo="/board" />
        <div style={{ padding: "16px 24px" }}>
          <Lead>Reminders are turned off. You can turn them on in Settings.</Lead>
          <div style={{ marginTop: "16px" }}>
            <Button to="/settings">Open settings</Button>
          </div>
        </div>
      </Page>
    );
  }

  if (next === undefined || next.dueAt === null) {
    return (
      <Page>
        <Header title="Reminder" backTo="/board" />
        <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <Lead>Nothing is due soon. You are all set.</Lead>
          <Button to="/board">Back to the board</Button>
        </div>
      </Page>
    );
  }

  const due = next.dueAt;
  return (
    <Page>
      <Header title="Reminder" backTo="/board" />
      <div style={{ padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <Lead>{new Date(now).toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}</Lead>
        <Card style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ fontSize: "13px", fontWeight: 800, color: colors.blue }}>{timingLine(due, now)}</div>
          <div style={{ fontSize: "26px", lineHeight: "32px", fontWeight: 800, letterSpacing: "-0.5px" }}>{next.title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", color: colors.muted }}>
            <Avatar name={next.owner} size={32} />
            {next.owner ? `${next.owner}, this one is yours` : "Nobody has this yet"} · {formatClock(new Date(due))}
          </div>
        </Card>
        <Button
          onClick={() => {
            toggleDone(next.id);
            navigate("/board");
          }}
        >
          Done
        </Button>
        <Button variant="secondary" onClick={() => setDue(next.id, due + HOUR_MS)}>
          Later (one hour)
        </Button>
        <Button variant="secondary" to="/speak">
          Reply by voice
        </Button>
      </div>
    </Page>
  );
}
