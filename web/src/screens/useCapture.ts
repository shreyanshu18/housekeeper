import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { parseCommand } from "../domain/commands";
import { hasHinglishTarget } from "../domain/hinglish";
import { polishUtterance } from "../domain/polish";
import type { Task } from "../domain/task";
import { useTasks } from "../store/tasks";

/** What one spoken or typed sentence did. The caller decides what to show. */
export type Outcome =
  | { readonly kind: "saved"; readonly tasks: readonly Task[] }
  | { readonly kind: "done"; readonly task: Task }
  | { readonly kind: "assigned"; readonly task: Task; readonly owner: string }
  | { readonly kind: "delete"; readonly task: Task }
  | { readonly kind: "unclear" };

/** The screen a typed sentence leads to. */
export function routeFor(outcome: Outcome): string {
  switch (outcome.kind) {
    case "saved":
      return "/speak/saved";
    case "delete":
      return `/task/delete?id=${encodeURIComponent(outcome.task.id)}`;
    case "done":
    case "assigned":
      return "/board";
    case "unclear":
      return "/states/not-understood";
  }
}

/**
 * Returns the function every input uses. It cleans the sentence, then acts on it: a command
 * changes an existing task, anything else is saved as new tasks. Nothing navigates here.
 */
export function useCapture(): (sentence: string) => Outcome {
  const { tasks, members, me, lastSavedIds, captureSentence, toggleDone, setOwner } = useTasks();
  const location = useLocation();
  // On a task's own screen, "this" means that task.
  const currentTaskId = location.pathname === "/task" ? new URLSearchParams(location.search).get("id") : null;

  return useCallback(
    (sentence: string): Outcome => {
      const text = polishUtterance(sentence);
      if (text.length === 0) {
        return { kind: "unclear" };
      }

      const command = parseCommand(text, tasks, members, me, { currentTaskId, recentTaskIds: lastSavedIds });
      // An unclear command that speaks to a family member in Hinglish is a new task instead.
      if (command.kind === "unclear" && !hasHinglishTarget(text, members)) {
        return { kind: "unclear" };
      }
      if (command.kind === "delete") {
        return { kind: "delete", task: command.task };
      }
      if (command.kind === "done") {
        toggleDone(command.task.id);
        return { kind: "done", task: command.task };
      }
      if (command.kind === "assign") {
        setOwner(command.task.id, command.owner);
        return { kind: "assigned", task: command.task, owner: command.owner };
      }

      const saved = captureSentence(text);
      return saved.length > 0 ? { kind: "saved", tasks: saved } : { kind: "unclear" };
    },
    [tasks, members, me, lastSavedIds, currentTaskId, captureSentence, toggleDone, setOwner],
  );
}
