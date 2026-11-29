import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { createServer } from "node:http";
import { createApp } from "./app.ts";
import { SyncStore } from "./store.ts";

const port = Number(process.env.PORT ?? 8787);
const databasePath = process.env.SYNC_DB ?? "./data/sync.db";

mkdirSync(dirname(databasePath), { recursive: true });
const store = new SyncStore(databasePath);
const trustProxy = process.env.TRUST_PROXY === "1";
const server = createServer(createApp({ store, trustProxy }));

server.listen(port, () => {
  console.log(`Ghar Saathi sync server listening on port ${port}, database ${databasePath}`);
});

function shutdown(): void {
  server.close(() => {
    store.close();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
