import { useState } from "react";
import { Alert, ScrollView, Share, StyleSheet, Text, TextInput, View } from "react-native";
import { PrimaryButton } from "../components/PrimaryButton";
import { SyncError } from "../sync/protocol";
import { useSync } from "../sync/SyncProvider";
import { colors, radius, spacing } from "../theme";

function messageFor(cause: unknown): string {
  if (cause instanceof SyncError || cause instanceof Error) {
    return cause.message;
  }
  return "Something went wrong. Please try again.";
}

const fieldStyle = {
  minHeight: 48,
  paddingHorizontal: spacing.lg,
  borderRadius: radius.md,
  backgroundColor: colors.surface,
  borderWidth: 1,
  borderColor: colors.border,
  fontSize: 16,
  color: colors.text,
} as const;

export default function FamilyScreen() {
  const {
    configured,
    session,
    ready,
    status,
    lastSyncedAt,
    createAccount,
    signIn,
    createFamily,
    joinFamily,
    leave,
    syncNow,
  } = useSync();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(action: () => Promise<unknown>) {
    if (busy) {
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await action();
      setPassword("");
    } catch (cause) {
      setError(messageFor(cause));
    } finally {
      setBusy(false);
    }
  }

  if (!ready) {
    return <View style={styles.screen} />;
  }

  if (!configured) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Sharing is not available yet</Text>
        <Text style={styles.body}>
          Everything still works on this phone. Sharing needs a sync server, and this build does not have one set
          up.
        </Text>
      </ScrollView>
    );
  }

  if (session === null) {
    const credentialsReady = username.trim().length > 0 && password.length > 0;
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Share tasks with family</Text>
        <Text style={styles.body}>
          Sign in with any username and password, on every phone you use. No email needed. Choose a new username to
          create an account, or use an existing one to sign in.
        </Text>

        <Text style={styles.label}>Username</Text>
        <TextInput
          accessibilityLabel="Username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={20}
          placeholder="e.g. sharma_family"
          placeholderTextColor={colors.muted}
          style={fieldStyle}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          accessibilityLabel="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={128}
          placeholder="At least 6 characters"
          placeholderTextColor={colors.muted}
          style={fieldStyle}
        />

        <PrimaryButton
          label="Sign in"
          disabled={busy || !credentialsReady}
          onPress={() => void run(() => signIn(username, password))}
        />
        <PrimaryButton
          label="Create account"
          variant="secondary"
          disabled={busy || !credentialsReady}
          onPress={() => void run(() => createAccount(username, password))}
        />

        <View style={styles.divider} />

        <Text style={styles.label}>Or use a family code</Text>
        <PrimaryButton
          label="Create a family code"
          variant="secondary"
          disabled={busy}
          onPress={() => void run(() => createFamily())}
        />
        <TextInput
          accessibilityLabel="Family code"
          value={code}
          onChangeText={setCode}
          placeholder="XXXXX-XXXXX-XXXXX-XXXXX-XXXXX"
          placeholderTextColor={colors.muted}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={40}
          style={fieldStyle}
        />
        <PrimaryButton
          label="Join with code"
          variant="secondary"
          disabled={busy || code.trim().length === 0}
          onPress={() => void run(() => joinFamily(code))}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
      </ScrollView>
    );
  }

  const who = session.username ? `Signed in as ${session.username}` : "Shared with a family code";
  const lastSynced =
    status === "syncing"
      ? "Syncing now…"
      : lastSyncedAt !== null
        ? `Last synced ${new Date(lastSyncedAt).toLocaleTimeString()}`
        : "Not synced yet";

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{who}</Text>
      <Text style={styles.body}>{lastSynced}</Text>

      <PrimaryButton
        label="Sync now"
        variant="secondary"
        disabled={busy || status === "syncing"}
        onPress={() => void run(() => syncNow())}
      />

      {session.username === null ? (
        <PrimaryButton
          label="Share the family code"
          variant="secondary"
          onPress={() =>
            void Share.share({ message: `Join our family in Ghar Saathi with this code: ${session.key}` })
          }
        />
      ) : null}

      <View style={styles.divider} />

      <PrimaryButton
        label="Sign out on this phone"
        variant="danger"
        disabled={busy}
        onPress={() =>
          Alert.alert(
            "Sign out?",
            "Tasks stay on this phone, but they will stop syncing. Sign in again any time.",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Sign out", style: "destructive", onPress: () => void run(() => leave()) },
            ],
          )
        }
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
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
  heading: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.muted,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: "600",
  },
});
