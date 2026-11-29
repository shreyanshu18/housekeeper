import { useState } from "react";
import { ApiError } from "../api/client";
import { colors } from "../design/tokens";
import { useAuth } from "../store/auth";
import { useTasks } from "../store/tasks";

/**
 * Makes a link for one task. The person it is for needs no account: they open the
 * link, mark the task done, and it updates on the account's phones.
 */
export function ShareLink({ taskId, recipient }: { readonly taskId: string; readonly recipient: string }) {
  const { session, api } = useAuth();
  const { syncNow } = useTasks();
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function createLink() {
    if (session === null || busy) {
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      // The task must be on the server before a link can point at it.
      await syncNow();
      const token = await api.createInvite(session.key, taskId, recipient);
      setUrl(`${window.location.origin}/i/${token}`);
    } catch (error) {
      setMessage(error instanceof ApiError ? error.message : "Could not make a link. Try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    if (url === null) {
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied.");
    } catch {
      setMessage("Select the link and copy it.");
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", paddingTop: "8px" }}>
      {url === null ? (
        <button
          type="button"
          onClick={() => void createLink()}
          disabled={busy || session === null}
          style={{
            height: "44px",
            borderRadius: "22px",
            border: `1px solid ${colors.hairline}`,
            background: "#fff",
            color: colors.blue,
            fontSize: "14px",
            fontWeight: 800,
            fontFamily: "inherit",
            cursor: "pointer",
            opacity: busy ? 0.6 : 1,
          }}
        >
          {busy ? "Making a link…" : `Send ${recipient} a link`}
        </button>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", lineHeight: "20px" }}>
          <span style={{ color: colors.muted }}>Anyone with this link can see the task and mark it done. It works for two weeks.</span>
          <input
            readOnly
            value={url}
            aria-label="Task link"
            onFocus={(event) => event.currentTarget.select()}
            style={{ height: "44px", borderRadius: "12px", border: `1px solid ${colors.hairline}`, padding: "0 12px", fontSize: "13px", fontFamily: "inherit", color: colors.ink }}
          />
          <button
            type="button"
            onClick={() => void copyLink()}
            style={{ height: "44px", borderRadius: "22px", border: 0, background: colors.navy, color: "#fff", fontSize: "14px", fontWeight: 800, fontFamily: "inherit", cursor: "pointer" }}
          >
            Copy link
          </button>
        </div>
      )}
      {message ? (
        <span role="status" style={{ fontSize: "13px", lineHeight: "18px", color: colors.muted }}>
          {message}
        </span>
      ) : null}
    </div>
  );
}
