import { useState } from "react";
import { Link } from "react-router-dom";
import GeneratedBoard from "../design/generated/Board";
import { leastBusyMember, unassignedOpen } from "../domain/assign";
import { dayKey, dayLabel, tasksForDay } from "../domain/day";
import { listNames } from "../domain/owners";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";
import { ScopeSwitch, WhoAreYou, emptyNote, type Scope } from "./board/BoardParts";
import { displayName, dueLabel, greeting, pickUndo, sortForBoard } from "./board/boardLogic";
import { JustAdded, NewMark } from "./board/JustAdded";
import { OfflineBanner, WaitingNote } from "./board/OfflineBanner";
import { UndoBar, useCountdown } from "./board/UndoBar";
import { useAppSpeaksFirst } from "./board/useAppSpeaksFirst";
import { WeekStrip } from "./board/WeekStrip";
import { DesignTaskCard, GoldNote, SparkleIcon } from "./designBits";

/** How long, in seconds, the board offers Undo after a save or a delete. */
const UNDO_SECONDS = 10;

/**
 * The design's Board (C1): greeting and family, the chosen day's summary, the week
 * calendar, Everyone / Mine, and the day's tasks, with the saved bar (C1b) after a change.
 */
export default function BoardScreen() {
  const { tasks, toggleDone, me, setMe, members, lastSavedIds, lastSavedAt, undoLastSaved, lastDeleted, undoDelete, prefs, status, pendingCount } =
    useTasks();
  const offline = status === "offline";
  const { session } = useAuth();

  // Undo for the newest save or delete from the last minute, decided when the board opens.
  const [undoKind] = useState(() => pickUndo(lastSavedAt, lastSavedIds.length, lastDeleted?.at ?? null, Date.now()));
  const [secondsLeft, stopUndo] = useCountdown(undoKind !== null ? UNDO_SECONDS : 0);
  const undoOpen = secondsLeft > 0;

  useAppSpeaksFirst({ username: session?.username ?? null, me, tasks, prefs, paused: undoOpen });

  // What was just saved, whoever it is for and whenever it is due.
  const justAdded = undoKind === "saved" ? sortForBoard(tasks.filter((task) => lastSavedIds.includes(task.id))) : [];

  // Until the person picks a scope: everyone right after a save, so new tasks for others
  // are seen, and otherwise their own tasks once they have chosen who they are.
  const [chosenScope, setScope] = useState<Scope | null>(null);
  const scope: Scope = chosenScope ?? (me !== null && justAdded.length === 0 ? "mine" : "everyone");
  // The day shown on the board. Starts on today; the week calendar moves it.
  const [chosenDay, setChosenDay] = useState<string | null>(null);

  const now = new Date();
  const today = dayKey(now);
  const day = chosenDay ?? today;
  const mineOnly = scope === "mine" && me !== null;
  const dayTasks = sortForBoard(tasksForDay(tasks, day, now));
  const scopedDayTasks = mineOnly ? dayTasks.filter((task) => task.owner === me) : dayTasks;
  // The new tasks head the list until the person moves to Mine or to another day.
  const added = !mineOnly && chosenDay === null ? justAdded : [];
  const shown = scopedDayTasks.filter((task) => !added.some((one) => one.id === task.id));
  const card = (task: (typeof tasks)[number]) => (
    <DesignTaskCard key={task.id} task={task} when={dueLabel(task, now)} onToggle={() => toggleDone(task.id)} />
  );
  // The calendar's dots follow the Everyone / Mine choice.
  const scopedTasks = mineOnly ? tasks.filter((task) => task.owner === me) : tasks;
  const total = dayTasks.length;
  const doneCount = dayTasks.filter((task) => task.doneAt !== null).length;
  const percent = total === 0 ? 0 : Math.round((doneCount / total) * 100);
  const unassigned = tasks.filter((task) => task.doneAt === null && task.owner === null).length;
  // The family's name is the account that made it, the same on every member's phone.
  const householdName = displayName(prefs.familyName ?? session?.username ?? "");

  // The design's suggestion card: a task nobody has, offered to the person with the lightest day.
  const waiting = unassignedOpen(tasks)[0];
  const lightest = waiting !== undefined ? leastBusyMember(tasks, members) : null;

  const savedOwners = [
    ...new Set(
      tasks
        .filter((task) => lastSavedIds.includes(task.id))
        .map((task) => task.owner)
        .filter((owner): owner is string => owner !== null),
    ),
  ];

  return (
    <>
      <GeneratedBoard
        slots={{
          scope: <ScopeSwitch value={scope} onChange={setScope} />,
          greeting: me !== null ? `${greeting(now)}, ${me}` : greeting(now),
          "family-name": (
            <Link to="/settings" className="hk-hit" style={{ color: "inherit", textDecoration: "none" }}>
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
            <div style={{ width: `${percent}%`, height: "8px", borderRadius: "4px", background: "#F0B94D", transition: "width 300ms ease" }} />
          ),
          "task-list": (
            <>
              {offline ? <OfflineBanner /> : null}
              {me === null && members.length > 0 ? <WhoAreYou members={members} onPick={setMe} /> : null}
              {waiting !== undefined && lightest !== null ? (
                <Link to="/suggestion" style={{ display: "block", textDecoration: "none" }}>
                  <GoldNote icon={<SparkleIcon />} title={`"${waiting.title}" has no owner`} line={`Give it to ${lightest}? Tap to decide.`} />
                </Link>
              ) : null}
              {added.length > 0 ? (
                <JustAdded>
                  {added.map((task) => (
                    <NewMark key={task.id}>{card(task)}</NewMark>
                  ))}
                </JustAdded>
              ) : null}
              {scope === "mine" && me === null ? (
                <div style={emptyNote}>Pick your name above to see your tasks.</div>
              ) : shown.length === 0 && added.length > 0 ? null : shown.length === 0 ? (
                <div style={emptyNote}>
                  {scope === "mine"
                    ? `Nothing assigned to ${me} on this day.`
                    : day === today
                      ? "Nothing to do. Tap the microphone to add a task."
                      : "Nothing planned for this day."}
                </div>
              ) : (
                shown.map(card)
              )}
              {offline ? <WaitingNote count={pendingCount} /> : null}
            </>
          ),
        }}
      />
      {undoOpen && undoKind === "saved" && lastSavedIds.length > 0 ? (
        <UndoBar
          title={lastSavedIds.length === 1 ? "Saved 1 task" : `Saved ${lastSavedIds.length} tasks`}
          line={savedOwners.length > 0 ? `For ${listNames(savedOwners)} · undo in ${secondsLeft} s` : `Undo in ${secondsLeft} s`}
          onUndo={() => {
            undoLastSaved();
            stopUndo();
          }}
        />
      ) : null}
      {undoOpen && undoKind === "deleted" && lastDeleted !== null ? (
        <UndoBar
          title={`Deleted "${lastDeleted.title}"`}
          line={`Undo in ${secondsLeft} s`}
          onUndo={() => {
            undoDelete();
            stopUndo();
          }}
        />
      ) : null}
    </>
  );
}
