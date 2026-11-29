import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ApiError } from "../api/client";
import { AuthLayout, ErrorNote, Hint, fieldInput, fieldLabel, primaryButton } from "../components/AuthLayout";
import { passwordProblem, usernameProblem } from "../domain/accountRules";
import { colors } from "../design/tokens";
import { useAuth } from "../store/auth";

type Stage =
  | { readonly kind: "loading" }
  | { readonly kind: "form"; readonly invitedBy: string; readonly memberName: string | null }
  | { readonly kind: "closed"; readonly message: string };

/**
 * Opened from a family invitation link. The person chooses their own name and password,
 * and joins the family. Each member then signs in with their own name.
 */
export default function JoinPage() {
  const { token = "" } = useParams();
  const navigate = useNavigate();
  const { api, joinFamily } = useAuth();
  const [stage, setStage] = useState<Stage>({ kind: "loading" });
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .getFamilyInvite(token)
      .then((view) => {
        if (!active) {
          return;
        }
        if (view.status === "open") {
          setStage({ kind: "form", invitedBy: view.invitedBy, memberName: view.memberName });
        } else if (view.status === "used") {
          setStage({ kind: "closed", message: "This invitation has already been used. Ask the family for a new one." });
        } else {
          setStage({ kind: "closed", message: "This invitation has expired. Ask the family for a new one." });
        }
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }
        const message =
          error instanceof ApiError && error.kind === "offline"
            ? error.message
            : "This invitation is not valid. Ask the family for a new one.";
        setStage({ kind: "closed", message });
      });
    return () => {
      active = false;
    };
  }, [api, token]);

  const nameProblem = name.length > 0 ? usernameProblem(name) : null;
  const passProblem = password.length > 0 ? passwordProblem(password) : null;
  const confirmProblem = confirm.length > 0 && confirm !== password ? "The passwords do not match." : null;
  const ready = name.length > 0 && password.length > 0 && confirm.length > 0 && !nameProblem && !passProblem && !confirmProblem;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!ready || busy) {
      return;
    }
    setBusy(true);
    setServerError(null);
    try {
      await joinFamily(token, name, password, stage.kind === "form" ? stage.memberName : null);
      navigate("/board", { replace: true });
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : "Something went wrong. Try again.");
      setBusy(false);
    }
  }

  if (stage.kind === "loading") {
    return null;
  }
  if (stage.kind === "closed") {
    return (
      <AuthLayout title="Invitation" intro={stage.message} backTo="/">
        <button type="button" onClick={() => navigate("/")} style={{ ...primaryButton, background: colors.navy }}>
          Back to the start
        </button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={stage.memberName !== null ? `Join as ${stage.memberName}` : "Join your family"}
      intro={
        stage.memberName !== null
          ? `${stage.invitedBy} invited you as ${stage.memberName}. Choose an account name and a password. You will see the tasks given to you, and you can give tasks to anyone in the family.`
          : `${stage.invitedBy} invited you. Choose your own name and a password. You will see the family's tasks, and you can pick who you are.`
      }
      backTo="/"
    >
      <form onSubmit={(event) => void submit(event)} noValidate style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <label style={fieldLabel}>
          Your name
          <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="username" autoCapitalize="none" maxLength={20} placeholder="e.g. rohan" style={fieldInput} />
          {nameProblem ? <ErrorNote message={nameProblem} /> : <Hint>3 to 20 letters, numbers or underscores. Other people in the family will see this name.</Hint>}
        </label>
        <label style={fieldLabel}>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" maxLength={128} style={fieldInput} />
          {passProblem ? <ErrorNote message={passProblem} /> : null}
        </label>
        <label style={fieldLabel}>
          Type the password again
          <input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} autoComplete="new-password" maxLength={128} style={fieldInput} />
          {confirmProblem ? <ErrorNote message={confirmProblem} /> : null}
        </label>
        <ErrorNote message={serverError} />
        <button type="submit" disabled={!ready || busy} style={{ ...primaryButton, opacity: ready && !busy ? 1 : 0.5 }}>
          {busy ? "Joining…" : "Join the family"}
        </button>
      </form>
    </AuthLayout>
  );
}
