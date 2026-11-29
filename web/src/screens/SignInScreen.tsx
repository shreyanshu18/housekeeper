import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ApiError } from "../api/client";
import { AuthLayout, ErrorNote, fieldInput, fieldLabel, primaryButton, secondaryButton } from "../components/AuthLayout";
import { useAuth } from "../store/auth";
import { safeNext } from "./nextPath";

/** Signs in on this device with an account's name and password. */
export default function SignInScreen() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { signIn } = useAuth();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const ready = name.trim().length > 0 && password.length > 0;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!ready || busy) {
      return;
    }
    setBusy(true);
    setServerError(null);
    try {
      await signIn(name, password);
      navigate(safeNext(params.get("next"), "/board"), { replace: true });
    } catch (error) {
      setServerError(error instanceof ApiError ? error.message : "Something went wrong. Try again.");
      setBusy(false);
    }
  }

  const createHref = params.get("next") ? `/account/sign-up?next=${encodeURIComponent(params.get("next") ?? "")}` : "/account/sign-up";

  return (
    <AuthLayout title="Welcome back" intro="Sign in with your account name and password." backTo="/">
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
            style={fieldInput}
          />
        </label>
        <label style={fieldLabel}>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            maxLength={128}
            style={fieldInput}
          />
        </label>

        <ErrorNote message={serverError} />

        <button type="submit" disabled={!ready || busy} style={{ ...primaryButton, marginTop: "6px", opacity: ready && !busy ? 1 : 0.5 }}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <Link to={createHref} style={{ ...secondaryButton, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
        Make a new account
      </Link>
    </AuthLayout>
  );
}
