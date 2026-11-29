import { useCallback, useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { router, Stack } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { PrimaryButton } from "../components/PrimaryButton";
import { TaskRow } from "../components/TaskRow";
import { setTaskDone } from "../db/tasks";
import type { Task } from "../domain/task";
import { useTasks } from "../hooks/useTasks";
import { useSync, type SyncStatus } from "../sync/SyncProvider";
import { colors, radius, spacing } from "../theme";

type ListItem =
  | { readonly kind: "header"; readonly key: string; readonly label: string }
  | { readonly kind: "task"; readonly key: string; readonly task: Task }
  | { readonly kind: "empty"; readonly key: string };

function describeSync(status: SyncStatus, signedIn: boolean, configured: boolean): string {
  if (!signedIn) {
    return configured ? "Saved on this phone. Share with family to sync." : "Saved on this phone.";
  }
  switch (status) {
    case "syncing":
      return "Syncing with family…";
    case "synced":
      return "Synced with family";
    case "offline":
      return "Offline. Changes will sync when you're back online.";
    case "error":
      return "Sync problem. Tap to retry.";
    case "local":
      return "Syncing with family";
  }
}

export default function BoardScreen() {
  const db = useSQLiteContext();
  const { tasks, error, reload } = useTasks();
  const { status, session, configured, syncNow, scheduleSync } = useSync();
  const now = new Date();

  const items = useMemo<ListItem[]>(() => {
    if (tasks === null) {
      return [];
    }
    const open = tasks.filter((task) => task.doneAt === null);
    const done = tasks.filter((task) => task.doneAt !== null);
    const result: ListItem[] = [];
    result.push({ kind: "header", key: "header-open", label: `To do · ${open.length}` });
    if (open.length === 0) {
      result.push({ kind: "empty", key: "empty-open" });
    }
    for (const task of open) {
      result.push({ kind: "task", key: task.id, task });
    }
    if (done.length > 0) {
      result.push({ kind: "header", key: "header-done", label: `Done · ${done.length}` });
      for (const task of done) {
        result.push({ kind: "task", key: task.id, task });
      }
    }
    return result;
  }, [tasks]);

  const toggleDone = useCallback(
    async (task: Task) => {
      try {
        await setTaskDone(db, task.id, task.doneAt === null);
        await reload();
        scheduleSync();
      } catch (cause) {
        console.warn("Could not update task", cause);
      }
    },
    [db, reload, scheduleSync],
  );

  const syncLine = describeSync(status, session !== null, configured);
  const syncNeedsAttention = status === "error";

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Family sharing"
              onPress={() => router.push("/family")}
              hitSlop={8}
            >
              <Text style={styles.headerAction}>Family</Text>
            </Pressable>
          ),
        }}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={syncLine}
        disabled={!syncNeedsAttention}
        onPress={() => void syncNow()}
        style={styles.syncBar}
      >
        <Text style={styles.syncText}>{syncLine}</Text>
      </Pressable>

      {error ? (
        <Pressable accessibilityRole="button" onPress={() => void reload()} style={styles.banner}>
          <Text style={styles.bannerText}>{error} Tap to retry.</Text>
        </Pressable>
      ) : null}

      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          if (item.kind === "header") {
            return <Text style={styles.sectionLabel}>{item.label}</Text>;
          }
          if (item.kind === "empty") {
            return <Text style={styles.empty}>Nothing to do right now. Add a task to get started.</Text>;
          }
          return (
            <TaskRow
              task={item.task}
              now={now}
              onPress={() => router.push(`/task/${item.task.id}`)}
              onToggleDone={() => void toggleDone(item.task)}
            />
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={<View style={styles.footerSpacer} />}
      />

      <View style={styles.footer}>
        <PrimaryButton
          label="Add a task"
          accessibilityHint="Opens the add task screen. Use the keyboard microphone to speak."
          onPress={() => router.push("/add")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  headerAction: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  syncBar: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  syncText: {
    fontSize: 13,
    color: colors.muted,
  },
  list: {
    padding: spacing.xl,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.muted,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  separator: {
    height: spacing.sm,
  },
  empty: {
    fontSize: 16,
    color: colors.muted,
    paddingVertical: spacing.lg,
  },
  banner: {
    margin: spacing.xl,
    marginBottom: 0,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.dangerSoft,
  },
  bannerText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "600",
  },
  footer: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    backgroundColor: colors.background,
  },
  footerSpacer: {
    height: spacing.lg,
  },
});
