import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { Preferences } from "../../data/cache";
import { dayKey } from "../../domain/day";
import { dueSoon, inQuietHours } from "../../domain/reminders";
import type { Task } from "../../domain/task";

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
    // Private windows may refuse storage; a reminder may then show again, which is harmless.
  }
}

/**
 * The design's "app speaks first": while the board is open, a reminder opens when one of
 * your tasks (or one nobody has) is due within 15 minutes, outside quiet hours, once per
 * task; and the morning summary opens the first time the board is seen each morning.
 * Nothing opens while `paused` (Undo is being offered).
 */
export function useAppSpeaksFirst({
  username,
  me,
  tasks,
  prefs,
  paused,
}: {
  readonly username: string | null;
  readonly me: string | null;
  readonly tasks: readonly Task[];
  readonly prefs: Preferences;
  readonly paused: boolean;
}): void {
  const navigate = useNavigate();

  useEffect(() => {
    if (username === null || paused) {
      return undefined;
    }
    const check = () => {
      const now = new Date();
      if (prefs.remindersOn && !inQuietHours(now, prefs.quietFrom, prefs.quietTo)) {
        const remindedKey = `housekeeper.reminded.${username}`;
        const reminded = new Set((readNote(remindedKey) ?? "").split(",").filter(Boolean));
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
  }, [username, paused, tasks, prefs, navigate, me]);
}
