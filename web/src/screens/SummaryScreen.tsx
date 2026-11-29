import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Avatar, Button, Card, Header, Label, Lead, Page } from "../components/Ui";
import { colors } from "../design/tokens";
import { formatClock } from "../domain/format";
import type { Task } from "../domain/task";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";

function greeting(now: Date): string {
  const hour = now.getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

function sameDay(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}

/** The sentences the summary reads aloud, built from what is really open today. */
export function summarySentences(todays: readonly Task[], undated: number, name: string, now: Date): string[] {
  const lines = [`${greeting(now)}${name ? `, ${name}` : ""}.`];
  if (todays.length === 0) {
    lines.push("Nothing is due today.");
  } else {
    lines.push(`You have ${todays.length} ${todays.length === 1 ? "thing" : "things"} today.`);
    for (const task of todays) {
      const when = task.dueAt !== null ? `at ${formatClock(new Date(task.dueAt))}` : "";
      lines.push(`${task.title}${task.owner ? `, ${task.owner}` : ""} ${when}.`.replace(/\s+\./, "."));
    }
  }
  if (undated > 0) {
    lines.push(`${undated} ${undated === 1 ? "task has" : "tasks have"} no time yet.`);
  }
  return lines;
}

/** Your day at a glance, with the option to hear it read aloud. */
export default function SummaryScreen() {
  const { tasks, prefs, me } = useTasks();
  const { session } = useAuth();
  const [speaking, setSpeaking] = useState(false);
  const [now] = useState(() => new Date());
  const speechAvailable = "speechSynthesis" in window;

  // Stop reading aloud when the person leaves the screen.
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const open = tasks.filter((task) => task.doneAt === null);
  const todays = open
    .filter((task) => task.dueAt !== null && sameDay(new Date(task.dueAt), now))
    .sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0));
  const undated = open.filter((task) => task.dueAt === null).length;
  const name = me ?? (session ? session.username.replace(/_/g, " ") : "");
  const sentences = summarySentences(todays, undated, name, now);

  function listen() {
    if (!speechAvailable) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sentences.join(" "));
    utterance.lang = "en-IN";
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  return (
    <Page>
      <Header title="Your day" backTo="/board" />
      <div style={{ padding: "8px 20px 32px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <Lead>
          {now.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}
        </Lead>
        <div style={{ fontSize: "28px", lineHeight: "34px", fontWeight: 800, letterSpacing: "-0.6px" }}>
          {greeting(now)}
          {name ? `, ${name}` : ""}
        </div>

        <div style={{ borderRadius: "24px", padding: "20px", background: `linear-gradient(135deg, ${colors.navy}, ${colors.blue})`, color: "#fff", display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            type="button"
            onClick={listen}
            disabled={!speechAvailable}
            aria-label="Listen to your day"
            style={{ width: "56px", height: "56px", borderRadius: "28px", border: 0, background: colors.gold, color: colors.ink, fontSize: "20px", fontWeight: 800, cursor: speechAvailable ? "pointer" : "not-allowed", flex: "none" }}
          >
            {speaking ? "■" : "▶"}
          </button>
          <div>
            <div style={{ fontSize: "18px", fontWeight: 800, lineHeight: "24px" }}>
              {speechAvailable ? (speaking ? "Reading your day…" : "Listen to your day") : "Reading aloud is not available here"}
            </div>
            <div style={{ fontSize: "14px", opacity: 0.8 }}>
              {todays.length} today · {undated} with no time
            </div>
          </div>
        </div>

        {!prefs.morningSummaryOn ? (
          <div style={{ fontSize: "14px", color: colors.muted }}>
            The morning summary is turned off in <Link to="/settings" style={{ color: colors.blue, fontWeight: 700 }}>Settings</Link>.
          </div>
        ) : null}

        <Label>Today</Label>
        <Card style={{ padding: "4px 16px" }}>
          {todays.length === 0 ? (
            <div style={{ padding: "16px 0", fontSize: "15px", color: colors.muted }}>Nothing is due today.</div>
          ) : (
            todays.map((task) => (
              <Link key={task.id} to={`/task?id=${encodeURIComponent(task.id)}`} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", textDecoration: "none", color: colors.ink, borderBottom: `1px solid ${colors.hairline}` }}>
                <Avatar name={task.owner} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "15px", fontWeight: 700 }}>{task.title}</div>
                  <div style={{ fontSize: "13px", color: colors.muted }}>{task.owner ?? "Anyone"}</div>
                </div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: colors.muted }}>
                  {task.dueAt !== null ? formatClock(new Date(task.dueAt)) : ""}
                </div>
              </Link>
            ))
          )}
        </Card>

        <div style={{ marginTop: "8px" }}>
          <Button to="/board">Open the board</Button>
        </div>
      </div>
    </Page>
  );
}
