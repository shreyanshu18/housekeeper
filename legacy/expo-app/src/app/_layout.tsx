import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { migrateDatabase } from "../db/migrations";
import { SyncProvider } from "../sync/SyncProvider";
import { colors } from "../theme";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="ghar-saathi.db" onInit={migrateDatabase}>
      <SyncProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: "Home board" }} />
          <Stack.Screen name="add" options={{ presentation: "modal", title: "Add a task" }} />
          <Stack.Screen name="task/[id]" options={{ title: "Task" }} />
          <Stack.Screen name="family" options={{ title: "Family sharing" }} />
        </Stack>
      </SyncProvider>
    </SQLiteProvider>
  );
}
