import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { parseCommand } from "../domain/commands";
import { useTasks } from "../store/tasks";

/**
 * Returns the function every input screen uses. It runs a spoken or typed
 * sentence through the rules, then moves to the screen that matches the result:
 * a command acts on an existing task, a new task is saved, and anything
 * unclear goes to the "not understood" state.
 */
export function useCapture(): (sentence: string) => void {
  const { tasks, members, me, captureSentence, toggleDone, setOwner } = useTasks();
  const navigate = useNavigate();

  return useCallback(
    (sentence: string) => {
      const text = sentence.trim();
      if (text.length === 0) {
        navigate("/states/not-understood");
        return;
      }

      const command = parseCommand(text, tasks, members, me);
      if (command.kind === "delete") {
        navigate(`/task/delete?id=${encodeURIComponent(command.task.id)}`);
        return;
      }
      if (command.kind === "done") {
        toggleDone(command.task.id);
        navigate("/board");
        return;
      }
      if (command.kind === "assign") {
        setOwner(command.task.id, command.owner);
        navigate("/board");
        return;
      }

      const saved = captureSentence(text);
      navigate(saved.length > 0 ? "/speak/saved" : "/states/not-understood");
    },
    [tasks, members, me, captureSentence, toggleDone, setOwner, navigate],
  );
}

