import { useEffect } from "react";
import type { MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedDelete from "../design/generated/DeleteConfirm";
import { classifyAnswer } from "../domain/answers";
import { useTasks } from "../store/tasks";
import { useVoiceAnswer } from "../voice/useVoiceAnswer";

/**
 * The design's delete sheet (C7b). Tap Delete, or say "yes, delete" / "keep it": when the
 * microphone is already allowed, the sheet listens by itself. The board then offers Undo
 * for 10 seconds.
 */
export default function DeleteScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const { getTask, removeTask } = useTasks();
  const task = id === null ? undefined : getTask(id);

  useEffect(() => {
    if (task === undefined) {
      navigate("/board", { replace: true });
    }
  }, [task, navigate]);

  // The voice hook always calls the latest version of this, so it needs no memo.
  function onAnswer(said: string) {
    if (id === null) {
      return;
    }
    const answer = classifyAnswer(said);
    if (answer.kind === "yes") {
      removeTask(id);
      navigate("/board");
    } else if (answer.kind === "no") {
      navigate(`/task?id=${encodeURIComponent(id)}`);
    }
  }
  const speech = useVoiceAnswer(onAnswer, true);

  if (task === undefined) {
    return null;
  }
  const taskId = task.id;

  function handleConfirm(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    removeTask(taskId);
    navigate("/board");
  }

  return (
    <GeneratedDelete
      slots={{
        "task-said": (
          <>
            You said <b style={{ color: "#0F1B33" }}>{`"Delete ${task.title.toLowerCase()}"`}</b>
          </>
        ),
        "task-title": `Delete "${task.title}"?`,
        "delete-note": `${task.owner ? `It goes off ${task.owner}'s list. ` : ""}You can undo for 10 seconds.`,
        "voice-hint": speech.listening ? 'Listening… say "yes, delete" or "keep it"' : 'Or say "yes, delete" or "keep it"',
      }}
      actions={{ confirm: handleConfirm }}
    />
  );
}
