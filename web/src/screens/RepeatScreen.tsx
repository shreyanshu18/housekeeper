import { useEffect } from "react";
import type { MouseEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import GeneratedRepeat from "../design/generated/Recurring";
import { colors } from "../design/tokens";
import { useHousehold } from "../store/HouseholdStore";

/**
 * The design's repeat sheet. The design preselects "Every month", so that is
 * what Repeat saves.
 */
export default function RepeatScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const { getTask, updateRepeat } = useHousehold();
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

  function handleRepeat(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    updateRepeat(taskId, "monthly");
    navigate("/board");
  }

  return (
    <GeneratedRepeat
      slots={{
        "repeat-title": `Repeat "${task.title}"?`,
        "repeat-said": (
          <>
            You said <b style={{ color: colors.ink }}>{`"Repeat ${task.title.toLowerCase()}"`}</b>
          </>
        ),
      }}
      actions={{ repeat: handleRepeat }}
    />
  );
}
