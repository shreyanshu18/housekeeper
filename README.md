# Housekeeper

Say a household task and it gets done. Housekeeper is a voice-first home task manager for families: say "Remind Papa to pay the electricity bill tomorrow at 6pm" and the task is saved, assigned and dated. Tap a checkbox to finish it, or say "delete the milk task" to remove it.

## What is in this repository

| Folder | What it is |
| --- | --- |
| `web/` | The web app (React, Vite, TypeScript). Deploy this folder to Vercel. |
| `server/` | The sync API (Node, SQLite). Accounts, sign-in and task sync. Deployed on Fly.io. |
| `docs/` | Pitch deck (PDF and source), screenshots, and the review with ratings and open items. |
| `legacy/` | The earlier Expo app. Not used by the web app. Safe to delete. |

## Run it locally

Requirements: Node.js 22 or newer.

Start the sync API (in one terminal):

```powershell
cd server
npm install
npm start
```

Start the web app (in another terminal). It talks to the live API by default; set `VITE_API_URL` to use a local one:

```powershell
cd web
npm install
npm run dev
```

With a local API, the web app needs `VITE_API_URL=http://127.0.0.1:8787` (the API port is 8787 by default). Open the printed address.

Voice input works in Chrome, Edge and Safari. Browsers without speech recognition get the typing screen.

## Deploy

**Web app on Vercel.** Import this repository on vercel.com, set **Root Directory** to `web`, and deploy. Vercel detects Vite. `web/vercel.json` rewrites deep links such as `/board` to the app. To point the build at another API, set the environment variable `VITE_API_URL`.

**Sync API on Fly.io.** From `server/`, with the Fly CLI signed in:

```powershell
fly apps create <your-app-name>
fly volumes create sync_data --region sin --size 1 --app <your-app-name>
fly deploy --app <your-app-name>
```

Set `app` in `server/fly.toml` to your app name first. Keep exactly one machine: the database lives on one volume. Back the volume up regularly.

After deploying the API, check it with `https://<your-app-name>.fly.dev/v1/healthz`, which should return `{"ok":true}`.

## Accounts

- Choose any account name (3 to 20 letters, numbers or underscores) and a password of at least 6 characters. No email is needed.
- The same name and password on another phone shows the same tasks.
- Sign out on a phone to remove the tasks from that phone. Sign in again to bring them back.
- Delete the account from the account page. This removes its tasks and every sign-in on every device.
- There is no password reset, because there is no email. A forgotten password cannot be recovered.

## How the screens match the design

- `web/design-source/` holds the design's HTML artboards.
- `web/scripts/generate-screens.mjs` converts each artboard into a React component. It keeps every inline style value, and turns links between artboards into routes.
- `web/scripts/screens.json` lists the screens and their routes. Live regions are declared there as **slots** (replaced with live data, with the design's content as the default) and **actions** (click handlers).
- `web/src/design/generated/` is the output. Regenerate with `npm run generate`. Do not edit it by hand.

The design calls the app "Ghar Saathi". The name is changed to Housekeeper in the generated copy.

## How data works

- Tasks are kept on the phone and synced to the account. The phone works offline; changes go out when it is back online.
- Each change is stamped with a time that is never earlier than the newest time the phone has seen, so a phone with a slow clock cannot lose its edits.
- When two phones change the same task, the later change wins. An edit made while a sync is running is kept.
- Deleting a task leaves a marker, so the deletion reaches other phones.
- Sentences are parsed by a rule-based parser (`web/src/domain/parseTask.ts`): owner, day, time and title. Several tasks in one sentence are split.

## Tests and checks

```powershell
cd web
npm test          # 54 tests: sentence rules, sync rules, accounts, two devices against the real API
npm run check     # TypeScript, strict mode
npm run build     # type check and production build

cd ..\server
npm test          # 26 tests: the HTTP API, sign-in, limits, account deletion
npm run typecheck
```

## Sharing a task

Open a task, tap **Send … a link**, then copy it. The person who opens it needs no account. They can see the task and mark it done. The link works for 14 days. The "Mine / Everyone" switch on the board shows the tasks of the person chosen on the account page.

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: web checks (types, lint, tests, build) and server checks (types, tests).

## Known limits

See `docs/REVIEW.md` for the full review. The main open items:

- Some design-only screens (family, settings, week, reminders, summary) show sample content.
- Speech input works in Chrome, Edge and Safari, in English only.
- No password reset.

## Licence

No licence has been chosen yet. Add one before publishing (for example MIT).
