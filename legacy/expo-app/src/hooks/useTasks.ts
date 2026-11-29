import { useCallback, useEffect, useState } from "react";
import { useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { listTasks } from "../db/tasks";
import type { Task } from "../domain/task";
import { useSync } from "../sync/SyncProvider";

interface TasksState {
  readonly tasks: readonly Task[] | null;
  readonly error: string | null;
  readonly reload: () => Promise<void>;
}

/**
 * Loads all tasks. Reloads when the screen gains focus and whenever a sync
 * brings in changes from other family phones.
 */
export function useTasks(): TasksState {
  const db = useSQLiteContext();
  const { dataRevision } = useSync();
  const [tasks, setTasks] = useState<readonly Task[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setTasks(await listTasks(db));
      setError(null);
    } catch (cause) {
      console.warn("Could not load tasks", cause);
      setError("Your tasks could not be loaded. Try again.");
    }
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  useEffect(() => {
    if (dataRevision > 0) {
      void reload();
    }
  }, [dataRevision, reload]);

  return { tasks, error, reload };
}
