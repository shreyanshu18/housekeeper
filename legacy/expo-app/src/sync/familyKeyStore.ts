import * as SecureStore from "expo-secure-store";
import type { Session } from "./protocol";

/**
 * The device's session (its key and optional username) is the only credential
 * the app holds. It lives in the platform secure store (Keychain / Android
 * Keystore), never in the database. Passwords are never stored.
 */
const STORE_KEY = "ghar_saathi.session";

function isSession(value: unknown): value is Session {
  const candidate = value as Partial<Session> | null;
  return (
    typeof candidate === "object" &&
    candidate !== null &&
    typeof candidate.key === "string" &&
    (candidate.username === null || typeof candidate.username === "string")
  );
}

export async function loadSession(): Promise<Session | null> {
  try {
    const raw = await SecureStore.getItemAsync(STORE_KEY);
    if (raw === null) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return isSession(parsed) ? parsed : null;
  } catch (cause) {
    console.warn("Could not read the saved session", cause);
    return null;
  }
}

export async function saveSession(session: Session): Promise<void> {
  await SecureStore.setItemAsync(STORE_KEY, JSON.stringify(session));
}

export async function clearSession(): Promise<void> {
  await SecureStore.deleteItemAsync(STORE_KEY);
}
