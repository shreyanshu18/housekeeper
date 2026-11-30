import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { useParams } from "react-router-dom";
import { ApiError, type InviteView } from "../api/client";
import GeneratedDone from "../design/generated/Done";
import GeneratedExpired from "../design/generated/Expired";
import GeneratedTaskLink from "../design/generated/TaskLink";
import { colors } from "../design/tokens";
import { formatDue } from "../domain/format";
import { ownerInitial } from "../domain/owners";
import { useAuth } from "../store/auth";

type Stage =
  | { readonly kind: "loading" }
  | { readonly kind: "open"; readonly view: InviteView }
  | { readonly kind: "done"; readonly title: string }
  | { readonly kind: "expired" }
  | { readonly kind: "error"; readonly message: string };

const chip: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  height: "28px",
  padding: "0 8px",
  borderRadius: "14px",
  background: colors.tint,
  color: colors.blue,
  border: `1px solid ${colors.tint}`,
  fontSize: "12px",
  fontWeight: 700,
  lineHeight: "16px",
};

/**
 * The page a receiver opens from a shared link. No account is needed: the link is the
 * access. It shows the design's task-link screen, marks the task done, and falls back
 * to the design's expired or done screens.
 */
export default function InvitePage() {
  const { token = "" } = useParams();
  const { api } = useAuth();
  const [stage, setStage] = useState<Stage>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    api
      .getInvite(token)
      .then((view) => {
        if (!active) {
          return;
        }
        if (view.status === "done") {
          setStage({ kind: "done", title: view.title });
        } else if (view.status === "expired") {
          setStage({ kind: "expired" });
        } else {
          setStage({ kind: "open", view });
        }
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }
        if (error instanceof ApiError && (error.kind === "not-found" || error.kind === "expired")) {
          setStage({ kind: "expired" });
        } else {
          setStage({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong." });
        }
      });
    return () => {
      active = false;
    };
  }, [api, token]);

  async function markDone(event: MouseEvent<HTMLElement>, title: string) {
    event.preventDefault();
    try {
      await api.completeInvite(token);
      setStage({ kind: "done", title });
    } catch (error) {
      if (error instanceof ApiError && (error.kind === "expired" || error.kind === "not-found")) {
        setStage({ kind: "expired" });
      } else {
        setStage({ kind: "error", message: "Could not mark it done. Check your connection and try again." });
      }
    }
  }

  if (stage.kind === "loading") {
    return null;
  }
  if (stage.kind === "done") {
    return <GeneratedDone slots={{ "done-message": `"${stage.title}" is marked done. The person who sent it can see that now.` }} />;
  }
  if (stage.kind === "expired") {
    return <GeneratedExpired />;
  }
  if (stage.kind === "error") {
    return (
      <div role="alert" style={{ minHeight: "var(--screen-height, 844px)", padding: "96px 24px", background: colors.surface }}>
        <div style={{ fontSize: "20px", fontWeight: 800, lineHeight: "26px" }}>{stage.message}</div>
      </div>
    );
  }

  const { view } = stage;
  const now = new Date();
  return (
    <GeneratedTaskLink
      slots={{
        "invite-avatar": ownerInitial(view.recipient),
        "invite-greeting": `Hi ${view.recipient}, you have a task`,
        "invite-title": view.title,
        "invite-chips": (
          <>
            <span style={chip}>{view.dueAt !== null ? formatDue(view.dueAt, now) : "No time set"}</span>
            {/* The owner is who the task is for, not who sent the link. */}
            <span style={chip}>{view.owner ? `For ${view.owner}` : "Shared with you"}</span>
          </>
        ),
      }}
      actions={{ "invite-done": (event) => void markDone(event, view.title) }}
    />
  );
}
