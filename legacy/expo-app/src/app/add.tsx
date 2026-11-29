import { useEffect, useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { PrimaryButton } from "../components/PrimaryButton";
import { insertTask, listKnownOwners } from "../db/tasks";
import { formatDue } from "../domain/format";
import { parseTask } from "../domain/parseTask";
import { useSync } from "../sync/SyncProvider";
import { colors, radius, spacing } from "../theme";

const MAX_LENGTH = 300;

export default function AddTaskScreen() {
  const db = useSQLiteContext();
  const { scheduleSync } = useSync();
  const [sentence, setSentence] = useState("");
  const [owner, setOwner] = useState("");
  const [knownNames, setKnownNames] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    listKnownOwners(db)
      .then(setKnownNames)
      .catch((cause: unknown) => console.warn("Could not load owners", cause));
  }, [db]);

  // Recomputed only when the sentence or known names change, not on every render.
  const now = useMemo(() => new Date(), [sentence]);
  const parsed = useMemo(
    () => parseTask(sentence, { now, knownNames }),
    [sentence, now, knownNames],
  );

  // The owner field follows the owner found in the sentence whenever that owner
  // changes, so a name typed into the sentence fills the field automatically.
  useEffect(() => {
    setOwner(parsed?.owner ?? "");
  }, [parsed?.owner]);

  async function save() {
    if (!parsed || saving) {
      return;
    }
    setSaving(true);
    setSaveError(null);
    try {
      await insertTask(db, {
        title: parsed.title,
        owner: owner.trim().length > 0 ? owner.trim() : null,
        dueAt: parsed.dueAt,
      });
      scheduleSync();
      router.back();
    } catch (cause) {
      console.warn("Could not save task", cause);
      setSaveError("The task could not be saved. Please try again.");
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>What needs doing?</Text>
      <TextInput
        accessibilityLabel="Task description"
        accessibilityHint="Type or dictate with the keyboard microphone"
        value={sentence}
        onChangeText={setSentence}
        placeholder="e.g. Buy milk for Papa tomorrow at 7pm"
        placeholderTextColor={colors.muted}
        multiline
        maxLength={MAX_LENGTH}
        autoFocus
        style={styles.input}
      />
      <Text style={styles.hint}>
        Tip: tap the microphone on your keyboard to speak the task.
      </Text>

      <View style={styles.preview}>
        <Text style={styles.previewHeading}>Preview</Text>
        {parsed ? (
          <>
            <Text style={styles.previewTitle}>{parsed.title}</Text>
            <Text style={styles.previewMeta}>
              {parsed.dueAt !== null ? formatDue(parsed.dueAt, now) : "No time set"}
            </Text>
          </>
        ) : (
          <Text style={styles.previewMeta}>Describe the task to see a preview.</Text>
        )}
      </View>

      <Text style={styles.label}>Who does it? (optional)</Text>
      <TextInput
        accessibilityLabel="Owner"
        value={owner}
        onChangeText={setOwner}
        placeholder="Name"
        placeholderTextColor={colors.muted}
        maxLength={40}
        style={styles.ownerInput}
      />

      {saveError ? <Text style={styles.error}>{saveError}</Text> : null}

      <View style={styles.actions}>
        <PrimaryButton
          label={saving ? "Saving…" : "Save task"}
          disabled={!parsed || saving}
          onPress={() => void save()}
        />
        <PrimaryButton label="Cancel" variant="secondary" onPress={() => router.back()} />
      </View>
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
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.muted,
  },
  input: {
    minHeight: 96,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 18,
    color: colors.text,
    textAlignVertical: "top",
  },
  ownerInput: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    fontSize: 16,
    color: colors.text,
  },
  hint: {
    fontSize: 14,
    color: colors.muted,
  },
  preview: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.amberSoft,
    gap: spacing.xs,
  },
  previewHeading: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.text,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  previewMeta: {
    fontSize: 14,
    color: colors.text,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "600",
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },
});
