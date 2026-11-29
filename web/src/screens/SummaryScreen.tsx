import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GeneratedSummary from "../design/generated/Summary";
import { unassignedOpen } from "../domain/assign";
import { dayKey, tasksForDay } from "../domain/day";
import { formatClock } from "../domain/format";
import type { Task } from "../domain/task";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";
import { MemberAvatar } from "./designBits";

const WEEKDAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function greeting(now: Date): string {
  const hour = now.getHours();
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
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

/** About how long reading the sentences aloud takes, rounded to 5 seconds. */
function readingSeconds(sentences: readonly string[]): number {
  const words = sentences.join(" ").split(/\s+/).length;
  return Math.max(5, Math.round(words / 2.5 / 5) * 5);
}

const rowStyle = { display: "flex", alignItems: "center", gap: "12px", minHeight: "60px", borderBottom: "1px solid #E3E7F0", textDecoration: "none", color: "#0F1B33" } as const;

/**
 * The design's morning summary (C9): today's things with who has each, read aloud on
 * request. It opens by itself the first time the Board is opened each morning.
 */
export default function SummaryScreen() {
  const { tasks, me } = useTasks();
  const { session } = useAuth();
  const [speaking, setSpeaking] = useState(false);
  const [now] = useState(() => new Date());
  const speechAvailable = "speechSynthesis" in window;

  // Stop reading aloud when the person leaves the screen.
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const todays = tasksForDay(tasks, dayKey(now), now)
    .filter((task) => task.doneAt === null)
    .sort((a, b) => (a.dueAt ?? Infinity) - (b.dueAt ?? Infinity));
  const undated = todays.filter((task) => task.dueAt === null).length;
  const timed = todays.filter((task) => task.dueAt !== null);
  const name = me ?? (session ? session.username.replace(/_/g, " ") : "");
  const sentences = summarySentences(timed, undated, name, now);
  const waiting = unassignedOpen(tasks);

  function listen() {
    if (!speechAvailable) {
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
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
    <GeneratedSummary
      slots={{
        "summary-head": (
          <>
            <div style={{ fontSize: "14px", color: "#5B6579", fontWeight: 500, lineHeight: "20px" }}>
              {`${WEEKDAY_LONG[now.getDay()]}, ${now.getDate()} ${MONTH_LONG[now.getMonth()]}`}
            </div>
            <div style={{ fontSize: "32px", lineHeight: "38px", fontWeight: 800, letterSpacing: "-.8px", marginTop: "4px" }}>
              {`${greeting(now)}${name ? `, ${name}` : ""}`}
            </div>
          </>
        ),
        listen: (
          <>
            <button
              type="button"
              onClick={listen}
              disabled={!speechAvailable}
              aria-label={speaking ? "Stop reading" : "Listen to summary"}
              style={{ width: "56px", height: "56px", borderRadius: "28px", border: 0, background: "#F0B94D", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", cursor: speechAvailable ? "pointer" : "not-allowed" }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F1B33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {speaking ? <path d="M7 6h3v12H7zM14 6h3v12h-3z" /> : <path d="M8 5l11 7-11 7z" />}
              </svg>
            </button>
            <div>
              <div style={{ fontSize: "20px", lineHeight: "26px", fontWeight: 800 }}>
                {speechAvailable ? (speaking ? "Reading your day…" : "Listen to your day") : "Reading aloud isn't available here"}
              </div>
              <div style={{ fontSize: "14px", opacity: 0.8, lineHeight: "20px" }}>{`${readingSeconds(sentences)} seconds`}</div>
            </div>
          </>
        ),
        "summary-body": (
          <>
            <div style={{ background: "#fff", borderRadius: "24px", padding: "4px 16px", boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)" }}>
              <div style={{ fontSize: "12px", fontWeight: 800, color: "#5B6579", letterSpacing: "1px", textTransform: "uppercase", padding: "12px 0 4px", lineHeight: "16px" }}>
                {`Today, ${todays.length} ${todays.length === 1 ? "thing" : "things"}`}
              </div>
              {todays.length === 0 ? (
                <div style={{ ...rowStyle, borderBottom: "none", color: "#5B6579", fontSize: "16px" }}>Nothing is due today.</div>
              ) : (
                todays.map((task, index) => (
                  <Link key={task.id} to={`/task?id=${encodeURIComponent(task.id)}`} style={{ ...rowStyle, borderBottom: index === todays.length - 1 ? "none" : rowStyle.borderBottom }}>
                    <MemberAvatar name={task.owner} size={40} />
                    <div style={{ flex: 1, fontSize: "16px", fontWeight: 700, lineHeight: "24px" }}>{task.title}</div>
                    <div style={{ fontSize: "14px", color: "#5B6579", fontWeight: 500, lineHeight: "20px" }}>
                      {task.dueAt !== null ? formatClock(new Date(task.dueAt)) : "Any time"}
                    </div>
                  </Link>
                ))
              )}
            </div>
            <div style={{ marginTop: "12px", background: "#FFF1D2", borderRadius: "24px", padding: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "16px", fontWeight: 800, color: "#6B4500", lineHeight: "24px" }}>
                  {waiting.length === 0 ? "Everything has an owner" : `${waiting.length} without an owner`}
                </div>
                <div style={{ fontSize: "14px", color: "#6B4500", opacity: 0.8, lineHeight: "20px" }}>
                  {waiting.length === 0 ? "Each task has someone on it." : `Say who should take "${waiting[0].title}".`}
                </div>
              </div>
              {waiting.length > 0 ? (
                <Link
                  to={`/speak/clarify?id=${encodeURIComponent(waiting[0].id)}`}
                  style={{ height: "44px", padding: "0 16px", borderRadius: "22px", background: "#0F1B33", color: "#fff", fontSize: "14px", fontWeight: 700, lineHeight: "20px", display: "inline-flex", alignItems: "center", textDecoration: "none" }}
                >
                  Choose
                </Link>
              ) : null}
            </div>
          </>
        ),
      }}
    />
  );
}
