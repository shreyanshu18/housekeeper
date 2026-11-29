import { useCallback, useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { PrimaryButton } from "../../components/PrimaryButton";
import { deleteTask, getTask, setTaskDone } from "../../db/tasks";
import { formatDue } from "../../domain/format";
import type { Task } from "../../domain/task";
import { useSync } from "../../sync/SyncProvider";
import { colors, radius, spacing } from "../../theme";

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const db = useSQLiteContext();
  const { scheduleSync } = useSync();
  const [task, setTask] = useState<Task | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setTask(await getTask(db, id));
      setError(null);
    } catch (cause) {
      console.warn("Could not load task", cause);
      setError("This task could not be loaded.");
    } finally {
      setLoaded(true);
    }
  }, [db, id]);

  useEffect(() => {
    void load();
  }, [load]);

  async function toggleDone() {
    if (!task || busy) {
      return;
    }
    setBusy(true);
    try {
      await setTaskDone(db, task.id, task.doneAt === null);
      await load();
      scheduleSync();
    } catch (cause) {
      console.warn("Could not update task", cause);
      setError("The task could not be updated.");
    } finally {
      setBusy(false);
    }
  }

  function confirmDelete() {
    if (!task) {
      return;
    }
    Alert.alert("Delete this task?", "This cannot be undone.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteTask(db, task.id)
            .then(() => {
              scheduleSync();
              router.back();
            })
            .catch((cause: unknown) => {
              console.warn("Could not delete task", cause);
              setError("The task could not be deleted.");
            });
        },
      },
    ]);
  }

  if (!loaded) {
    return <View style={styles.screen} />;
  }

  if (!task) {
    return (
      <View style={styles.screen}>
        <Text style={styles.message}>{error ?? "This task no longer exists."}</Text>
        <PrimaryButton label="Back to board" variant="secondary" onPress={() => router.back()} />
      </View>
    );
  }

  const isDone = task.doneAt !== null;
  const now = new Date();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.meta}>
          {task.owner ? `Owner: ${task.owner}` : "No owner"}
        </Text>
        <Text style={styles.meta}>
          {task.dueAt !== null ? `Due: ${formatDue(task.dueAt, now)}` : "No time set"}
        </Text>
        <Text style={styles.status}>{isDone ? "Done" : "To do"}</Text>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <PrimaryButton
        label={isDone ? "Mark as to do" : "Mark as done"}
        disabled={busy}
        onPress={() => void toggleDone()}
      />
      <PrimaryButton label="Delete task" variant="danger" onPress={confirmDelete} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  card: {
    padding: spacing.xl,
    gap: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
  },
  meta: {
    fontSize: 16,
    color: colors.muted,
  },
  status: {
    marginTop: spacing.sm,
    fontSize: 14,
    fontWeight: "800",
    color: colors.text,
  },
  message: {
    fontSize: 16,
    color: colors.muted,
    padding: spacing.xl,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "600",
  },
});
