import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { clearlyLightest, usualOwner } from "../domain/assign";
import { ownerByRule, type AssignRule } from "../domain/rules";
import { parseCommand } from "../domain/commands";
import { dayKey } from "../domain/day";
import { hasHinglishTarget } from "../domain/hinglish";
import { polishUtterance } from "../domain/polish";
import type { Repeat, Task } from "../domain/task";
import { useTasks } from "../store/tasks";

/** What one spoken or typed sentence did. The caller decides what to show. */
export type Outcome =
  /** Saved. `needsOwner` is a task nobody could be picked for: ask once who should do it. */
  | { readonly kind: "saved"; readonly tasks: readonly Task[]; readonly needsOwner: Task | null }
  | { readonly kind: "done"; readonly task: Task }
  | { readonly kind: "assigned"; readonly task: Task; readonly owner: string }
  | { readonly kind: "moved"; readonly task: Task; readonly dueAt: number; readonly previous: number | null }
  | { readonly kind: "repeated"; readonly task: Task; readonly repeat: Repeat; readonly previous: Repeat }
  | { readonly kind: "delete"; readonly task: Task }
  | { readonly kind: "rule"; readonly words: string; readonly owner: string; readonly previous: readonly AssignRule[] }
  /** "What's on Thursday?": open that day ("YYYY-MM-DD") in the Week view. */
  | { readonly kind: "show"; readonly day: string }
  | { readonly kind: "unclear" };

/** The screen a typed sentence leads to. */
export function routeFor(outcome: Outcome): string {
  switch (outcome.kind) {
    case "saved":
      return outcome.needsOwner !== null ? `/speak/clarify?id=${encodeURIComponent(outcome.needsOwner.id)}` : "/speak/saved";
    case "delete":
      return `/task/delete?id=${encodeURIComponent(outcome.task.id)}`;
    case "show":
      return `/week?day=${outcome.day}`;
    case "done":
    case "assigned":
    case "rule":
    case "moved":
    case "repeated":
      return "/board";
    case "unclear":
      return "/states/not-understood";
  }
}

/**
 * Returns the function every input uses. It cleans the sentence, then acts on it: a command
 * changes an existing task, anything else is saved as new tasks. A new task with no owner
 * goes to whoever usually does it, as the design says; if nobody ever has, the caller asks
 * once. Nothing navigates here.
 */
export function useCapture(): (sentence: string) => Outcome {
  const { tasks, members, me, prefs, lastSavedIds, captureSentence, toggleDone, setOwner, setDue, updateRepeat, teachRule } =
    useTasks();
  const location = useLocation();
  // On a task's own screen, or when replying to a reminder by voice, "this" means that task.
  const query = new URLSearchParams(location.search);
  const currentTaskId = location.pathname === "/task" ? query.get("id") : location.pathname === "/speak" ? query.get("task") : null;

  return useCallback(
    (sentence: string): Outcome => {
      const text = polishUtterance(sentence);
      if (text.length === 0) {
        return { kind: "unclear" };
      }

      const command = parseCommand(text, tasks, members, me, { currentTaskId, recentTaskIds: lastSavedIds, now: new Date() });
      // An unclear command that speaks to a family member in Hinglish is a new task instead.
      if (command.kind === "unclear" && !hasHinglishTarget(text, members)) {
        return { kind: "unclear" };
      }
      switch (command.kind) {
        case "delete":
          return { kind: "delete", task: command.task };
        case "done":
          toggleDone(command.task.id);
          return { kind: "done", task: command.task };
        case "assign":
          setOwner(command.task.id, command.owner);
          return { kind: "assigned", task: command.task, owner: command.owner };
        case "move":
          setDue(command.task.id, command.dueAt);
          return { kind: "moved", task: command.task, dueAt: command.dueAt, previous: command.task.dueAt };
        case "repeat":
          updateRepeat(command.task.id, command.repeat);
          return { kind: "repeated", task: command.task, repeat: command.repeat, previous: command.task.repeat };
        case "rule":
          return { kind: "rule", words: command.words, owner: command.owner, previous: teachRule(command.words, command.owner) };
        case "show":
          return { kind: "show", day: dayKey(new Date(command.at)) };
        default:
          break;
      }

      const saved = captureSentence(text);
      if (saved.length === 0) {
        return { kind: "unclear" };
      }
      // Everything has an owner: the name said, else a rule the family taught, else who usually
      // does it, else whoever has clearly the lightest day, else ask once.
      const now = new Date();
      const owned = saved.map((task) => {
        if (task.owner !== null) {
          return task;
        }
        const owner =
          ownerByRule(task.title, prefs.rules) ??
          usualOwner(task.title, tasks, task.id) ??
          clearlyLightest(tasks, members, now, task.dueAt);
        if (owner === null) {
          return task;
        }
        setOwner(task.id, owner);
        return { ...task, owner };
      });
      return { kind: "saved", tasks: owned, needsOwner: owned.find((task) => task.owner === null) ?? null };
    },
    [tasks, members, me, prefs, lastSavedIds, currentTaskId, captureSentence, toggleDone, setOwner, setDue, updateRepeat, teachRule],
  );
}
