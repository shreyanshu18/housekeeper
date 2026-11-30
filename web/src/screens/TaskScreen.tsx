import { useEffect } from "react";
import type { MouseEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import GeneratedTask from "../design/generated/TaskDetail";
import { colors } from "../design/tokens";
import { ClockIcon, SparkIcon } from "../components/icons";
import { formatDue } from "../domain/format";
import { ownerInitial, ownerTone } from "../domain/owners";
import { useTasks } from "../store/tasks";
import { ShareLink } from "./ShareLink";

const iconTile = {
  width: "36px",
  height: "36px",
  borderRadius: "12px",
  background: colors.tint,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flex: "none",
} as const;

const detailRow = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  minHeight: "60px",
  padding: "0 16px",
  borderBottom: `1px solid ${colors.hairline}`,
} as const;

/** The design's Task detail, for the task chosen on the board. */
export default function TaskScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");
  const { getTask, toggleDone, setOwner, members, me } = useTasks();
  const task = id === null ? undefined : getTask(id);
  const now = new Date();

  useEffect(() => {
    if (task === undefined) {
      navigate("/board", { replace: true });
    }
  }, [task, navigate]);

  if (task === undefined) {
    return null;
  }

  const tone = ownerTone(task.owner);
  const taskId = task.id;
  // "Due soon" means open and due within the next two hours, or already overdue.
  const dueSoon = task.doneAt === null && task.dueAt !== null && task.dueAt < now.getTime() + 2 * 60 * 60 * 1000;

  function handleDone(event: MouseEvent<HTMLElement>) {
    event.preventDefault();
    toggleDone(taskId);
    navigate("/board");
  }

  return (
    <GeneratedTask
      slots={{
        title: task.title,
        "due-chip": dueSoon ? (
          <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 8px", borderRadius: "14px", background: colors.goldSoft, color: "#6B4500", border: `1px solid ${colors.goldSoft}`, fontSize: "12px", fontWeight: 700, lineHeight: "16px" }}>
            {task.dueAt !== null && task.dueAt < now.getTime() ? "Overdue" : "Due soon"}
          </span>
        ) : (
          // An empty fragment, not null: null would show the design's placeholder chip.
          <></>
        ),
        details: (
          <>
            <div style={detailRow}>
              <div style={iconTile}>
                <ClockIcon size={20} color={colors.blue} />
              </div>
              <div style={{ flex: "1", fontSize: "14px", color: colors.muted, fontWeight: "500", lineHeight: "20px" }}>
                When
              </div>
              <div style={{ fontSize: "16px", fontWeight: "700", lineHeight: "24px" }}>
                {task.dueAt !== null ? formatDue(task.dueAt, now) : "No time set"}
              </div>
            </div>
            <div style={{ ...detailRow, borderBottom: `1px solid ${colors.hairline}` }}>
              <div style={iconTile}>
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "12px",
                    background: tone.background,
                    color: tone.text,
                    fontSize: "11px",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {ownerInitial(task.owner)}
                </div>
              </div>
              <div style={{ flex: "1", fontSize: "14px", color: colors.muted, fontWeight: "500", lineHeight: "20px" }}>
                Who
              </div>
              <select
                aria-label="Assign this task to"
                value={task.owner ?? ""}
                onChange={(event) => setOwner(taskId, event.target.value === "" ? null : event.target.value)}
                style={{ maxWidth: "55%", padding: "10px 0", margin: "-10px 0", border: 0, background: "transparent", color: colors.ink, fontSize: "16px", fontWeight: 700, lineHeight: "24px", fontFamily: "inherit", textAlign: "right", cursor: "pointer" }}
              >
                <option value="">Anyone</option>
                {members.map((member) => (
                  <option key={member} value={member}>
                    {member === me ? `${member} (me)` : member}
                  </option>
                ))}
              </select>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 16px",
                fontSize: "14px",
                lineHeight: "20px",
                color: "#6B4500",
                background: colors.goldSoft,
              }}
            >
              <SparkIcon size={20} color="#6B4500" />
              {task.repeat === "none" ? "Tap Mark done when it is finished." : `Repeats ${task.repeat}.`}
            </div>
          </>
        ),
        activity: (
          <>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "16px",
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
              <div style={{ fontSize: "14px", lineHeight: "20px" }}>
                <b>{task.owner ?? "Anyone"}</b> is down for this
                <div style={{ color: colors.muted, fontSize: "12px", lineHeight: "16px" }}>
                  {`Added ${formatDue(task.createdAt, now)}`}
                </div>
              </div>
            </div>
            {task.doneAt !== null ? (
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "16px", background: colors.successSoft, flex: "none" }} />
                <div style={{ fontSize: "14px", lineHeight: "20px" }}>
                  Marked done
                  <div style={{ color: colors.muted, fontSize: "12px", lineHeight: "16px" }}>
                    {formatDue(task.doneAt, now)}
                  </div>
                </div>
              </div>
            ) : null}
            {task.doneAt === null ? <ShareLink taskId={taskId} recipient={task.owner ?? "there"} /> : null}
            <Link
              to={`/task/delete?id=${encodeURIComponent(taskId)}`}
              style={{ height: "48px", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", borderRadius: "16px", border: "1px solid #E3E7F0", background: "#fff", color: "#B3261E", fontSize: "16px", fontWeight: 700, textDecoration: "none" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B3261E" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
              </svg>
              Delete task
            </Link>
          </>
        ),
      }}
      actions={{ "mark-done": handleDone }}
    />
  );
}

