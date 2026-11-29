import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { parseCommand } from "../domain/commands";
import { useHousehold } from "../store/HouseholdStore";

/**
 * Returns the function every input screen uses. It runs a spoken or typed
 * sentence through the rules, then moves to the screen that matches the result:
 * a command acts on an existing task, a new task is saved, and anything
 * unclear goes to the "not understood" state.
 */
export function useCapture(): (sentence: string) => void {
  const { tasks, captureSentence, toggleDone } = useHousehold();
  const navigate = useNavigate();

  return useCallback(
    (sentence: string) => {
      const text = sentence.trim();
      if (text.length === 0) {
        navigate("/states/not-understood");
        return;
      }

      const command = parseCommand(text, tasks);
      if (command.kind === "delete") {
        navigate(`/task/delete?id=${encodeURIComponent(command.task.id)}`);
        return;
      }
      if (command.kind === "done") {
        toggleDone(command.task.id);
        navigate("/board");
        return;
      }

      const saved = captureSentence(text);
      navigate(saved.length > 0 ? "/speak/working" : "/states/not-understood");
    },
    [tasks, captureSentence, toggleDone, navigate],
  );
}
