import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ApiError } from "../api/client";
import { AuthLayout, ErrorNote, Hint, fieldInput, fieldLabel, primaryButton, secondaryButton } from "../components/AuthLayout";
import { passwordProblem, usernameProblem } from "../domain/accountRules";
import { useAuth } from "../store/auth";
import { safeNext } from "./nextPath";

/** Creates an account. No email: a name and a password are enough. */
export default function SignUpScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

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
      await signUp(name, password);
      navigate(safeNext(params.get("next"), "/onboarding/microphone"), { replace: true });
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : "Something went wrong. Try again.");
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Make your account"
      intro="Choose a name and a password. No email is needed. Use the same name on every phone to see the same tasks."
      backTo="/"
    >
      <form onSubmit={(event) => void submit(event)} noValidate style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <label style={fieldLabel}>
          Account name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={40}
            placeholder="e.g. sharma_family"
            aria-invalid={nameProblem !== null}
            aria-describedby="name-hint"
            style={fieldInput}
          />
          <span id="name-hint">{nameProblem ? <ErrorNote message={nameProblem} /> : <Hint>3 to 20 letters, numbers or underscores.</Hint>}</span>
        </label>

        <label style={fieldLabel}>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            maxLength={128}
            placeholder="At least 6 characters"
            aria-invalid={passProblem !== null}
            style={fieldInput}
          />
          {passProblem ? <ErrorNote message={passProblem} /> : null}
        </label>

        <label style={fieldLabel}>
          Type the password again
          <input
            type="password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            autoComplete="new-password"
            maxLength={128}
            aria-invalid={confirmProblem !== null}
            style={fieldInput}
          />
          {confirmProblem ? <ErrorNote message={confirmProblem} /> : null}
        </label>

        <ErrorNote message={serverError} />

        <button type="submit" disabled={!ready || busy} style={{ ...primaryButton, marginTop: "6px", opacity: ready && !busy ? 1 : 0.5 }}>
          {busy ? "Creating your account…" : "Create account"}
        </button>
      </form>

      <Link to={`/account/sign-in${params.get("next") ? `?next=${encodeURIComponent(params.get("next") ?? "")}` : ""}`} style={{ ...secondaryButton, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
        I already have an account
      </Link>
    </AuthLayout>
  );
}
