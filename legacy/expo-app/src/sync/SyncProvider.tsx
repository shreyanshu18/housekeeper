import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AppState } from "react-native";
import { useSQLiteContext } from "expo-sqlite";
import { detachFromFamily, prepareForNewFamily } from "../db/sync";
import { runSync } from "./engine";
import { clearSession, loadSession, saveSession } from "./familyKeyStore";
import { createSyncClient, SyncError, type Session, type SyncClient } from "./protocol";

/** Base URL of the sync server, e.g. https://sync.example.com. Empty means sharing is off. */
const SYNC_BASE_URL = (process.env.EXPO_PUBLIC_SYNC_URL ?? "").trim();

const SCHEDULE_DELAY_MS = 1_500;
const PERIODIC_SYNC_MS = 30_000;

export type SyncStatus = "local" | "syncing" | "synced" | "offline" | "error";

export interface SyncContextValue {
  /** False when this build has no sync server configured. */
  readonly configured: boolean;
  /** The signed-in session on this phone, or null when the phone is local-only. */
  readonly session: Session | null;
  /** True once the saved session has been read from secure storage. */
  readonly ready: boolean;
  readonly status: SyncStatus;
  readonly lastSyncedAt: number | null;
  /** Increments whenever a sync brings in changes, so screens can reload. */
  readonly dataRevision: number;
  /** Creates a username and password. Returns the family space it created. */
  readonly createAccount: (username: string, password: string) => Promise<void>;
  /** Signs in on this phone with an existing username and password. */
  readonly signIn: (username: string, password: string) => Promise<void>;
  /** Creates a family space without an account and returns its code. */
  readonly createFamily: () => Promise<string>;
  /** Joins a family space with a code shared by another phone. */
  readonly joinFamily: (code: string) => Promise<void>;
  /** Signs this phone out. Tasks stay on the phone; sync stops. */
  readonly leave: () => Promise<void>;
  readonly syncNow: () => Promise<void>;
  /** Asks for a sync shortly after a local change, batching quick edits together. */
  readonly scheduleSync: () => void;
}

const SyncContext = createContext<SyncContextValue | null>(null);

/** Formats a raw code as XXXXX-XXXXX-... and tolerates spaces, dashes and lower case. */
export function formatFamilyCode(input: string): string {
  const raw = input.toUpperCase().replace(/[\s-]/g, "");
  return raw.match(/.{1,5}/g)?.join("-") ?? "";
}

export function SyncProvider({ children }: { readonly children: ReactNode }) {
  const db = useSQLiteContext();
  const client: SyncClient | null = useMemo(
    () => (SYNC_BASE_URL.length > 0 ? createSyncClient({ baseUrl: SYNC_BASE_URL }) : null),
    [],
  );

  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<SyncStatus>("local");
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [dataRevision, setDataRevision] = useState(0);

  // Refs let callbacks read the latest session without being re-created on every change.
  const sessionRef = useRef<Session | null>(null);
  const queueRef = useRef<Promise<void>>(Promise.resolve());
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setActiveSession = useCallback((next: Session | null) => {
    sessionRef.current = next;
    setSession(next);
  }, []);

  const requireClient = useCallback((): SyncClient => {
    if (client === null) {
      throw new Error("Family sharing is not set up in this version of the app.");
    }
    return client;
  }, [client]);

  const runOnce = useCallback(async (): Promise<void> => {
    const current = sessionRef.current;
    if (current === null || client === null) {
      return;
    }
    setStatus("syncing");
    try {
      const result = await runSync(db, client, current.key);
      setLastSyncedAt(Date.now());
      setStatus("synced");
      if (result.pulled > 0) {
        setDataRevision((revision) => revision + 1);
      }
    } catch (cause) {
      if (cause instanceof SyncError && cause.kind === "unauthorized") {
        // This device's key was revoked (for example, signed out elsewhere). Stop syncing here.
        console.warn("Session no longer valid; stopping sync on this phone");
        await clearSession();
        await detachFromFamily(db);
        setActiveSession(null);
        setStatus("error");
        return;
      }
      if (cause instanceof SyncError && (cause.kind === "network" || cause.kind === "timeout")) {
        setStatus("offline");
        return;
      }
      console.warn("Sync failed", cause);
      setStatus("error");
    }
  }, [client, db, setActiveSession]);

  /** Runs syncs one at a time, in order, so two cycles never interleave. */
  const syncNow = useCallback((): Promise<void> => {
    const next = queueRef.current.then(runOnce);
    queueRef.current = next.catch(() => undefined);
    return next;
  }, [runOnce]);

  const scheduleSync = useCallback(() => {
    if (sessionRef.current === null) {
      return;
    }
    if (debounceRef.current !== null) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      debounceRef.current = null;
      void syncNow();
    }, SCHEDULE_DELAY_MS);
  }, [syncNow]);

  /** Stores a new session and starts from scratch: pull everything, upload everything local. */
  const beginSharing = useCallback(
    async (next: Session) => {
      await saveSession(next);
      await prepareForNewFamily(db);
      setActiveSession(next);
    },
    [db, setActiveSession],
  );

  // Read the saved session once at startup.
  useEffect(() => {
    let active = true;
    loadSession().then((saved) => {
      if (!active) {
        return;
      }
      setActiveSession(saved);
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, [setActiveSession]);

  // Sync when sharing starts, when the app comes to the foreground, and periodically while open.
  const signedIn = session !== null;
  useEffect(() => {
    if (!signedIn) {
      return;
    }
    void syncNow();
    const interval = setInterval(() => void syncNow(), PERIODIC_SYNC_MS);
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        void syncNow();
      }
    });
    return () => {
      clearInterval(interval);
      subscription.remove();
      if (debounceRef.current !== null) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
    };
  }, [signedIn, syncNow]);

  const createAccount = useCallback(
    async (username: string, password: string) => {
      const created = await requireClient().createAccount(username.trim(), password);
      await beginSharing(created);
    },
    [beginSharing, requireClient],
  );

  const signIn = useCallback(
    async (username: string, password: string) => {
      const found = await requireClient().signIn(username.trim(), password);
      await beginSharing(found);
    },
    [beginSharing, requireClient],
  );

  const createFamily = useCallback(async (): Promise<string> => {
    const key = formatFamilyCode(await requireClient().createFamily());
    await beginSharing({ key, username: null });
    return key;
  }, [beginSharing, requireClient]);

  const joinFamily = useCallback(
    async (input: string): Promise<void> => {
      const key = formatFamilyCode(input);
      await requireClient().verifyKey(key);
      await beginSharing({ key, username: null });
    },
    [beginSharing, requireClient],
  );

  const leave = useCallback(async (): Promise<void> => {
    if (debounceRef.current !== null) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    const current = sessionRef.current;
    if (current !== null && client !== null) {
      // Best effort: even if the server cannot be reached, this phone still signs out.
      try {
        await client.signOut(current.key);
      } catch (cause) {
        console.warn("Could not revoke the key on the server", cause);
      }
    }
    await clearSession();
    await detachFromFamily(db);
    setActiveSession(null);
    setStatus("local");
    setLastSyncedAt(null);
  }, [client, db, setActiveSession]);

  const value = useMemo<SyncContextValue>(
    () => ({
      configured: client !== null,
      session,
      ready,
      status: session === null ? "local" : status,
      lastSyncedAt,
      dataRevision,
      createAccount,
      signIn,
      createFamily,
      joinFamily,
      leave,
      syncNow,
      scheduleSync,
    }),
    [client, session, ready, status, lastSyncedAt, dataRevision, createAccount, signIn, createFamily, joinFamily, leave, syncNow, scheduleSync],
  );

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
}

export function useSync(): SyncContextValue {
  const value = useContext(SyncContext);
  if (value === null) {
    throw new Error("useSync must be used inside SyncProvider");
  }
  return value;
}
