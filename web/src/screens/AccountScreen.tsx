import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { colors, shadows } from "../design/tokens";
import { useHousehold } from "../store/HouseholdStore";

const field: CSSProperties = {
  width: "100%",
  minHeight: "56px",
  padding: "0 16px",
  borderRadius: "16px",
  border: `1px solid ${colors.hairline}`,
  background: "#fff",
  fontSize: "16px",
  color: colors.ink,
  fontFamily: "inherit",
};

const primary: CSSProperties = {
  width: "100%",
  height: "56px",
  borderRadius: "16px",
  border: 0,
  background: colors.navy,
  color: "#fff",
  fontSize: "16px",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
  boxShadow: shadows.button,
};

const secondary: CSSProperties = {
  ...primary,
  background: "#fff",
  color: colors.ink,
  border: `1px solid ${colors.hairline}`,
  boxShadow: "none",
};

/**
 * Optional account, reached from the Board. A name and password kept only in
 * this browser: no email, no server, nothing leaves the device.
 */
export default function AccountScreen() {
  const navigate = useNavigate();
  const { account, signUp, signIn, signOut } = useHousehold();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(mode: "create" | "signin", event: FormEvent) {
    event.preventDefault();
    if (busy) {
      return;
    }
    setBusy(true);
    setError(null);
    try {
      if (mode === "create") {
        await signUp(name, password);
      } else {
        await signIn(name, password);
      }
      setPassword("");
      navigate("/board");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const credentialsReady = name.trim().length >= 2 && password.length >= 4;

  return (
    <div style={{ minHeight: "844px", background: colors.surface, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "56px 24px 8px", display: "flex", alignItems: "center", gap: "4px" }}>
        <Link
          to="/board"
          aria-label="Back"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "22px",
            background: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colors.ink,
            boxShadow: shadows.card,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
        <div style={{ flex: 1, textAlign: "center", fontSize: "20px", fontWeight: 800, lineHeight: "26px", paddingRight: "44px" }}>
          Account
        </div>
      </div>

      <div style={{ padding: "24px 24px 0", display: "flex", flexDirection: "column", gap: "16px" }}>
        {account ? (
          <>
            <div style={{ fontSize: "32px", lineHeight: "38px", fontWeight: 800, letterSpacing: "-0.8px" }}>
              Hi, {account.name}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "24px", color: colors.muted }}>
              You are signed in on this phone. Your tasks stay in this browser.
            </div>
            <button
              type="button"
              onClick={() => {
                signOut();
                navigate("/board");
              }}
              style={secondary}
            >
              Sign out
            </button>
          </>
        ) : (
          <form style={{ display: "flex", flexDirection: "column", gap: "12px" }} onSubmit={(event) => void submit("create", event)}>
            <div style={{ fontSize: "32px", lineHeight: "38px", fontWeight: 800, letterSpacing: "-0.8px" }}>
              Make an account
            </div>
            <div style={{ fontSize: "16px", lineHeight: "24px", color: colors.muted }}>
              Any name and password will do. No email is needed.
            </div>
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: 700, color: colors.muted }}>
              Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="username"
                placeholder="e.g. Sharma family"
                style={field}
              />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: 700, color: colors.muted }}>
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                placeholder="At least 4 characters"
                style={field}
              />
            </label>
            {error ? (
              <div role="alert" style={{ fontSize: "14px", lineHeight: "20px", color: colors.danger, fontWeight: 600 }}>
                {error}
              </div>
            ) : null}
            <button type="submit" disabled={!credentialsReady || busy} style={{ ...primary, opacity: credentialsReady ? 1 : 0.5 }}>
              Create account
            </button>
            <button
              type="button"
              disabled={!credentialsReady || busy}
              onClick={(event) => void submit("signin", event)}
              style={{ ...secondary, opacity: credentialsReady ? 1 : 0.5 }}
            >
              I already have one
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
