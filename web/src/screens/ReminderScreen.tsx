import { useState } from "react";
import type { MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedReminder from "../design/generated/Reminder";
import { formatClock } from "../domain/format";
import { inQuietHours, nextReminder, timingLine } from "../domain/reminders";
import { hourLabel } from "./SettingsScreen";
import { useTasks } from "../store/tasks";

export { inQuietHours, nextReminder } from "../domain/reminders";

const WEEKDAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const HOUR_MS = 60 * 60 * 1000;

/** "3:45", the clock on the design's lock screen. */
function lockClock(date: Date): string {
  const hour = date.getHours() % 12 === 0 ? 12 : date.getHours() % 12;
  return `${hour}:${String(date.getMinutes()).padStart(2, "0")}`;
}

/** Notification buttons sit above the design's full-screen tap area. */
const raised = { position: "relative", zIndex: 1 } as const;
const chip = { height: "32px", padding: "0 12px", borderRadius: "16px", border: 0, background: "#EEF2FA", color: "#0F1B33", fontSize: "14px", fontWeight: 700, lineHeight: "20px", fontFamily: "inherit", cursor: "pointer" } as const;

/**
 * The design's reminder (C10), shown as a notification on the lock screen. It opens by
 * itself when a task is due within 15 minutes; Done, Later and Reply by voice all work,
 * and "Reply by voice" applies what is said ("make it 7pm") to this task.
 */
export default function ReminderScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { tasks, prefs, toggleDone, setDue } = useTasks();
  // The time is read once when the screen opens, so the screen stays steady while it is shown.
  const [now] = useState(() => Date.now());
  const requested = params.get("id");
  const task = (requested !== null ? tasks.find((item) => item.id === requested && item.doneAt === null) : undefined) ?? nextReminder(tasks, now);
  const date = new Date(now);
  const quiet = inQuietHours(date, prefs.quietFrom, prefs.quietTo);

  function open(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    navigate(task !== undefined ? `/task?id=${encodeURIComponent(task.id)}` : "/board");
  }

  let body;
  if (!prefs.remindersOn || quiet || task === undefined || task.dueAt === null) {
    const message = !prefs.remindersOn
      ? "Reminders are off. Turn them on in Settings."
      : quiet
        ? `Quiet hours until ${hourLabel(prefs.quietTo)}. Reminders wait until then.`
        : "Nothing is due soon. You're all set.";
    body = (
      <div style={{ ...raised, flex: 1 }}>
        <div style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 800 }}>{message}</div>
        <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
          <button type="button" className="hk-hit" style={{ ...chip, background: "#14284B", color: "#fff" }} onClick={() => navigate(prefs.remindersOn ? "/board" : "/settings")}>
            {prefs.remindersOn ? "Open the board" : "Open settings"}
          </button>
        </div>
      </div>
    );
  } else {
    const due = task.dueAt;
    body = (
      <div style={{ ...raised, flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: 700, lineHeight: "20px" }}>
          <span>Housekeeper</span>
          <span style={{ color: "#5B6579", fontWeight: 500 }}>now</span>
        </div>
        <div style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 800, marginTop: "2px" }}>{`${task.title} at ${formatClock(new Date(due))}`}</div>
        <div style={{ fontSize: "14px", lineHeight: "20px", color: "#5B6579" }}>
          {`${task.owner ? `${task.owner}, this is yours.` : "Nobody has this yet."} ${timingLine(due, now)}`}
        </div>
        <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
          <button
            type="button"
            style={{ ...chip, background: "#14284B", color: "#fff" }}
            onClick={() => {
              toggleDone(task.id);
              navigate("/board");
            }}
          >
            Done
          </button>
          <button
            type="button"
            style={chip}
            onClick={() => {
              setDue(task.id, due + HOUR_MS);
              navigate("/board");
            }}
          >
            Later
          </button>
          <button type="button" style={chip} onClick={() => navigate(`/speak?task=${encodeURIComponent(task.id)}`)}>
            Reply by voice
          </button>
        </div>
      </div>
    );
  }

  return (
    <GeneratedReminder
      slots={{
        "reminder-clock": (
          <>
            <div style={{ fontSize: "16px", fontWeight: 700, opacity: 0.8, lineHeight: "24px" }}>
              {`${WEEKDAY_LONG[date.getDay()]}, ${date.getDate()} ${MONTH_LONG[date.getMonth()]}`}
            </div>
            <div style={{ fontSize: "84px", lineHeight: "92px", fontWeight: 800, letterSpacing: "-3px" }}>{lockClock(date)}</div>
          </>
        ),
        notification: (
          <>
            <div style={{ ...raised, width: "44px", height: "44px", borderRadius: "12px", background: "#14284B", display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F0B94D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="3" width="6" height="11" rx="3" />
                <path d="M5 11a7 7 0 0014 0M12 18v3" />
              </svg>
            </div>
            {body}
          </>
        ),
      }}
      actions={{ open }}
    />
  );
}
