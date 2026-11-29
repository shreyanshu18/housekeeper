import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { ApiError, createApi, type ApiClient, type Session } from "../api/client";
import { clearData, clearSession, loadSession, markNewAccount, saveMe, saveSession } from "../data/cache";

export interface AuthValue {
  /** False until a saved session has been checked against the server. */
  readonly ready: boolean;
  readonly session: Session | null;
  /** Creates an account and signs this device in. Throws ApiError with a message to show. */
  readonly signUp: (username: string, password: string) => Promise<void>;
  readonly signIn: (username: string, password: string) => Promise<void>;
  /** Joins the family from an invitation link, with a new name and password. `memberName` is who this person is in the family. */
  readonly joinFamily: (token: string, username: string, password: string, memberName?: string | null) => Promise<void>;
  readonly signOut: () => Promise<void>;
  /** Permanently deletes the account and signs this device out. Throws ApiError if the server refuses. */
  readonly deleteAccount: () => Promise<void>;
  /** Called when the server no longer accepts this device's key. */
  readonly expire: () => void;
  readonly api: ApiClient;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children, api: injectedApi }: { readonly children: ReactNode; readonly api?: ApiClient }) {
  const api = useMemo(() => injectedApi ?? createApi(), [injectedApi]);
  // The saved session is read once, when the app first renders. With no saved session, the app is ready at once.
  const [saved] = useState<Session | null>(() => loadSession());
  const [session, setSession] = useState<Session | null>(saved);
  const [ready, setReady] = useState(saved === null);

  // Check a saved session once. Only a clear "no" signs the device out; being offline keeps it.
  useEffect(() => {
    let active = true;
    if (saved === null) {
      return undefined;
    }
    api
      .checkKey(saved.key)
      .catch((error: unknown) => {
        if (error instanceof ApiError && error.kind === "unauthorized") {
          clearSession();
          if (active) {
            setSession(null);
          }
        }
      })
      .finally(() => {
        if (active) {
          setReady(true);
        }
      });
    return () => {
      active = false;
    };
  }, [api, saved]);

  const signUp = useCallback(
    async (username: string, password: string) => {
      const created = await api.createAccount(username, password);
      markNewAccount(created.username);
      saveSession(created);
      setSession(created);
    },
    [api],
  );

  const signIn = useCallback(
    async (username: string, password: string) => {
      const found = await api.signIn(username, password);
      saveSession(found);
      setSession(found);
    },
    [api],
  );

  const joinFamily = useCallback(
    async (token: string, username: string, password: string, memberName: string | null = null) => {
      const joined = await api.joinFamily(token, username, password);
      // The invitation said who this is, so Mine shows their tasks from the first moment.
      if (memberName !== null) {
        saveMe(joined.username, memberName);
      }
      saveSession(joined);
      setSession(joined);
    },
    [api],
  );

  const signOut = useCallback(async () => {
    const current = session;
    clearSession();
    setSession(null);
    if (current !== null) {
      clearData(current.username);
      try {
        await api.signOut(current.key);
      } catch {
        // The device is signed out here either way; the server key can expire on its own.
      }
    }
  }, [api, session]);

  const deleteAccount = useCallback(async () => {
    const current = session;
    if (current === null) {
      return;
    }
    // Ask the server first, so a failure leaves the account and its data intact.
    await api.deleteAccount(current.key);
    clearData(current.username);
    clearSession();
    setSession(null);
  }, [api, session]);

  const expire = useCallback(() => {
    clearSession();
    setSession(null);
  }, []);

  const value = useMemo<AuthValue>(
    () => ({ ready, session, signUp, signIn, joinFamily, signOut, deleteAccount, expire, api }),
    [ready, session, signUp, signIn, joinFamily, signOut, deleteAccount, expire, api],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (value === null) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}
