import { Pressable, StyleSheet, Text, View } from "react-native";
import { formatDue } from "../domain/format";
import type { Task } from "../domain/task";
import { colors, minTouchTarget, radius, spacing } from "../theme";

interface TaskRowProps {
  readonly task: Task;
  readonly now: Date;
  readonly onPress: () => void;
  readonly onToggleDone: () => void;
}

export function TaskRow({ task, now, onPress, onToggleDone }: TaskRowProps) {
  const isDone = task.doneAt !== null;
  const detail = [
    task.owner,
    task.dueAt !== null ? formatDue(task.dueAt, now) : null,
  ]
    .filter((part): part is string => part !== null)
    .join(" · ");

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={`Mark "${task.title}" ${isDone ? "not done" : "done"}`}
        accessibilityState={{ checked: isDone }}
        hitSlop={8}
        onPress={onToggleDone}
        style={({ pressed }) => [styles.checkbox, isDone && styles.checkboxDone, pressed && styles.pressed]}
      >
        {isDone ? <Text style={styles.tick}>✓</Text> : null}
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={task.title}
        accessibilityHint="Opens task details"
        onPress={onPress}
        style={({ pressed }) => [styles.body, pressed && styles.pressed]}
      >
        <Text style={[styles.title, isDone && styles.titleDone]} numberOfLines={2}>
          {task.title}
        </Text>
        {detail.length > 0 ? (
          <Text style={styles.detail} numberOfLines={1}>
            {detail}
          </Text>
        ) : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  checkbox: {
    width: minTouchTarget,
    height: minTouchTarget,
    borderRadius: minTouchTarget / 2,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxDone: {
    backgroundColor: colors.successSoft,
    borderColor: colors.success,
  },
  tick: {
    color: colors.success,
    fontSize: 18,
    fontWeight: "800",
  },
  body: {
    flex: 1,
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  titleDone: {
    color: colors.muted,
    textDecorationLine: "line-through",
  },
  detail: {
    fontSize: 14,
    color: colors.muted,
  },
  pressed: {
    opacity: 0.7,
  },
});
