import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthLayout, ErrorNote, primaryButton, secondaryButton } from "../components/AuthLayout";
import { colors } from "../design/tokens";
import { useAuth } from "../store/auth";
import { useTasks, type SyncStatus } from "../store/tasks";

function statusLine(status: SyncStatus, lastSyncedAt: number | null): string {
  switch (status) {
    case "syncing":
      return "Syncing now…";
    case "offline":
      return "Offline. Your changes are saved here and will sync when you are back online.";
    case "error":
      return "Sync had a problem. Your tasks are safe on this phone. We will try again.";
    case "synced":
      return lastSyncedAt !== null ? `Synced at ${new Date(lastSyncedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : "Synced";
    case "local":
      return "Not signed in on this phone.";
  }
}

/** Account page: who is signed in, the sync state, signing out and deleting the account. */
export default function AccountScreen() {
  const navigate = useNavigate();
  const { session, signOut, deleteAccount } = useAuth();
  const { status, lastSyncedAt, syncNow, me, setMe, members } = useTasks();
  const [busy, setBusy] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDeleteAccount() {
    setBusy(true);
    setError(null);
    try {
      await deleteAccount();
      navigate("/", { replace: true });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete the account. Try again.");
      setBusy(false);
    }
  }

  if (session === null) {
    return null;
  }

  async function handleSyncNow() {
    setError(null);
    await syncNow();
  }

  async function handleSignOut() {
    setBusy(true);
    setError(null);
    try {
      await signOut();
      navigate("/", { replace: true });
    } catch {
      setError("Could not sign out. Try again.");
      setBusy(false);
    }
  }

  return (
    <AuthLayout title={`Signed in as ${session.username}`} intro="Your tasks are kept on this phone and synced to your account." backTo="/board">
      <div style={{ background: "#fff", borderRadius: "24px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)" }}>
        <span style={{ fontSize: "12px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase", color: colors.muted }}>I am</span>
        <div role="radiogroup" aria-label="Which family member you are" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {[...members, "Someone else"].map((name) => {
            const value = name === "Someone else" ? null : name;
            const selected = value === me;
            return (
              <button
                key={name}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setMe(value)}
                style={{
                  height: "40px",
                  padding: "0 14px",
                  borderRadius: "20px",
                  border: `1px solid ${selected ? colors.navy : colors.hairline}`,
                  background: selected ? colors.tint : "#fff",
                  color: colors.ink,
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {name}
              </button>
            );
          })}
        </div>
        <span style={{ fontSize: "14px", lineHeight: "20px", color: colors.muted }}>
          Mine on the board shows the tasks assigned to you. Only this phone knows this choice.
        </span>
      </div>

      <div style={{ background: "#fff", borderRadius: "24px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "6px", boxShadow: "0 1px 2px rgba(15,27,51,.05),0 8px 24px rgba(15,27,51,.06)" }}>
        <span style={{ fontSize: "12px", fontWeight: 800, letterSpacing: "1px", textTransform: "uppercase", color: colors.muted }}>Sync</span>
        <span style={{ fontSize: "16px", lineHeight: "24px", fontWeight: 600 }}>{statusLine(status, lastSyncedAt)}</span>
      </div>

      <button type="button" onClick={() => void handleSyncNow()} disabled={status === "syncing"} style={{ ...secondaryButton, opacity: status === "syncing" ? 0.5 : 1 }}>
        Sync now
      </button>
      <button
        type="button"
        onClick={() => void handleSignOut()}
        disabled={busy}
        style={{ ...primaryButton, background: colors.danger, boxShadow: "none", opacity: busy ? 0.5 : 1 }}
      >
        {busy ? "Signing out…" : "Sign out on this phone"}
      </button>
      <p style={{ margin: 0, fontSize: "14px", lineHeight: "20px", color: colors.muted }}>
        Signing out removes your tasks from this phone. Sign in again any time to get them back.
      </p>

      <div style={{ height: "1px", background: colors.hairline, margin: "8px 0" }} />

      {confirmingDelete ? (
        <div role="alertdialog" aria-label="Delete account" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <p style={{ margin: 0, fontSize: "16px", lineHeight: "24px", fontWeight: 700 }}>Delete this account for good?</p>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: "20px", color: colors.muted }}>
            Your tasks and this account are removed everywhere. This cannot be undone.
          </p>
          <button
            type="button"
            onClick={() => void handleDeleteAccount()}
            disabled={busy}
            style={{ ...primaryButton, background: colors.danger, boxShadow: "none", opacity: busy ? 0.5 : 1 }}
          >
            {busy ? "Deleting…" : "Yes, delete my account"}
          </button>
          <button type="button" onClick={() => setConfirmingDelete(false)} disabled={busy} style={secondaryButton}>
            Keep my account
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirmingDelete(true)} style={{ ...secondaryButton, color: colors.danger }}>
          Delete account
        </button>
      )}
      <ErrorNote message={error} />
    </AuthLayout>
  );
}
