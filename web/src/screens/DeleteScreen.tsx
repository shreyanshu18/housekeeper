import { useEffect } from "react";
import type { MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedDelete from "../design/generated/DeleteConfirm";
import { colors } from "../design/tokens";
import { useHousehold } from "../store/HouseholdStore";

/** The design's delete sheet. Confirming removes the task from the board. */
export default function DeleteScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const { getTask, removeTask } = useHousehold();
  const task = id === null ? undefined : getTask(id);

  useEffect(() => {
    if (task === undefined) {
      navigate("/board", { replace: true });
    }
  }, [task, navigate]);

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
            You said <b style={{ color: colors.ink }}>{`"Delete ${task.title.toLowerCase()}"`}</b>
          </>
        ),
        "task-title": `Delete "${task.title}"?`,
      }}
      actions={{ confirm: handleConfirm }}
    />
  );
}
