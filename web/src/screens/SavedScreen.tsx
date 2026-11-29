import { useNavigate } from "react-router-dom";
import type { MouseEvent } from "react";
import GeneratedSaved from "../design/generated/Saved";
import { colors, shadows } from "../design/tokens";
import { SparkIcon } from "../components/icons";
import { formatDue } from "../domain/format";
import type { Task } from "../domain/task";
import { listNames, ownerInitial, ownerTone } from "../domain/owners";
import { useTasks } from "../store/tasks";

function SavedCard({ task, now }: { readonly task: Task; readonly now: Date }) {
  const tone = ownerTone(task.owner);
  const who = task.owner ?? "Anyone";
  const when = task.dueAt !== null ? formatDue(task.dueAt, now) : "No time set";
  return (
    <div style={{ padding: "12px", marginBottom: "10px", background: "#fff", borderRadius: "24px", boxShadow: shadows.card }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "20px",
            background: tone.background,
            color: tone.text,
            fontSize: "14px",
            fontWeight: "800",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "none",
            lineHeight: "20px",
          }}
        >
          {ownerInitial(task.owner)}
        </div>
        <div style={{ flex: "1" }}>
          <div style={{ fontSize: "16px", lineHeight: "24px", fontWeight: "800" }}>{task.title}</div>
          <div style={{ fontSize: "14px", color: colors.muted, fontWeight: "500", lineHeight: "20px" }}>
            {`${who} · ${when}`}
          </div>
        </div>
      </div>
      {task.owner ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginTop: "10px",
            padding: "8px 8px",
            borderRadius: "12px",
            background: colors.surface,
            fontSize: "12px",
            lineHeight: "16px",
            fontWeight: "700",
            color: colors.muted,
          }}
        >
          <SparkIcon size={16} color={colors.blue} />
          {`You said "${task.owner}"`}
        </div>
      ) : null}
    </div>
  );
}

/** The design's first-times Saved screen, listing what the last sentence saved. */
export default function SavedScreen() {
  const navigate = useNavigate();
  const { tasks, lastSavedIds, undoLastSaved } = useTasks();
  const now = new Date();
  const saved = lastSavedIds
    .map((id) => tasks.find((task) => task.id === id))
    .filter((task): task is Task => task !== undefined);

  function handleUndo(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    undoLastSaved();
    navigate("/board");
  }

  const title = saved.length === 0 ? "Nothing saved yet" : `Saved ${saved.length} ${saved.length === 1 ? "task" : "tasks"}`;
  const owners = [...new Set(saved.map((task) => task.owner).filter((owner): owner is string => owner !== null))];
  const subtitle =
    owners.length > 0 ? `Assigned to ${listNames(owners)}.` : "No one is assigned yet. You can add an owner later.";

  return (
    <GeneratedSaved
      slots={{
        "saved-title": title,
        "saved-sub": subtitle,
        "saved-list": (
          <>
            {saved.map((task) => (
              <SavedCard key={task.id} task={task} now={now} />
            ))}
            <div style={{ margin: "4px 4px 0" }}>
              <div style={{ height: "6px", borderRadius: "3px", background: colors.hairline }}>
                <div style={{ width: "70%", height: "6px", borderRadius: "3px", background: colors.gold }} />
              </div>
              <div style={{ fontSize: "14px", lineHeight: "20px", color: colors.muted, marginTop: "8px" }}>
                Undo now so nobody gets the wrong task.
              </div>
            </div>
          </>
        ),
      }}
      actions={{ undo: handleUndo }}
    />
  );
}

