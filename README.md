# Housekeeper

Say a household task and it gets done. Housekeeper is a voice-first home task manager for families: say "Remind Papa to pay the electricity bill tomorrow at 6pm" and the task is saved, assigned and dated. Tap a checkbox to finish it, or say "delete the milk task" to remove it.

## What is in this repository

| Folder | What it is |
| --- | --- |
| `web/` | The web app (React, Vite, TypeScript). Deploy this folder to Vercel. |
| `server/` | The sync API (Node, SQLite). Accounts, sign-in and task sync. Deployed on Fly.io. |
| `docs/` | Pitch decks (PDF and source), screenshots, the [submission pack](docs/SUBMISSION.md), and the review with ratings and open items. |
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
npm test          # 198 tests: sentence rules, Hinglish, voice, sync, screens, accessibility
npm run check     # TypeScript, strict mode
npm run build     # type check and production build

cd ..\server
npm test          # 33 tests: the HTTP API, sign-in, family invites and rules, limits, account deletion
npm run typecheck
```

## Voice

- One tap on the mic starts listening (allow the microphone when the browser asks). Tap again to finish, or just stop: once a task is saved the screen closes by itself. Cancel (or Escape) discards what was being said.
- Each finished sentence is saved at once. The board opens on Everyone with the new tasks first under "Just added", and shows an Undo bar for 10 seconds.
- Fillers such as "um" are removed, and "7 p.m." is read as 7pm.
- A fragment that ends mid-sentence ("tell Dadi to") waits briefly for the rest.
- English, Hinglish and Devanagari instructions for a named family member become tasks for that person. For example, "Rohan को 8 बजे खेलने जाना है" becomes "Go to play for Rohan", due at 8pm.
- Fix by voice: "move the milk to tomorrow", "make it 7pm", "make it monthly", "give it to Mum", "mark it done", "delete it". Each change can be undone.
- Ask by voice: "What's on Thursday?" opens that day in the Week view.
- Owners, as the design's "How I assign tasks" says: the name you say, else a rule you taught, else who usually does a similar task, else whoever has clearly the lightest day, else one question. The Board suggests someone for anything left without an owner.
- Teach rules by voice: "From now on, Rohan does the milk" (or "give the milk to Rohan from now on"). The family shares them across phones, and the newest rule for a thing wins.
- Answer by voice: say "yes", "no" or a name on the suggestion sheet, and "yes, delete" or "keep it" on the delete sheet.
- The app speaks first: a reminder opens when a task is due within 15 minutes (not in quiet hours), and the morning summary opens the first time the Board is opened each morning.
- Speech recognition is English (India). Chrome, Edge and Safari support it; other browsers get the typing screen.

## Family

- An invite link carries the person's name, so joining sets who they are and their tasks show under Mine.
- Send on the invite screen makes the link, then offers WhatsApp, a text message, Copy link or the phone's share sheet. The person is marked sent once one is used.
- The family's member list and rules are kept on the server and shared by every phone. Each phone shows the family's name and greets the person.
- The first-time "Tell me about your family" step sets the family to exactly the names said.
- The Board shows an offline note and a count of waiting changes when the server can't be reached.

## Sharing a task

Open a task, tap **Send … a link**, then copy it. The person who opens it needs no account. They can see the task and mark it done. The link works for 14 days. The "Mine / Everyone" switch on the board shows the tasks of the person chosen on the account page.

## Continuous integration

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: web checks (types, lint, tests, build) and server checks (types, tests).

## Known limits

See `docs/REVIEW.md` for the full review. The main open items:

- Reminders appear only while the app is open on the Board. There are no notifications when it is closed.
- Speech input is English (India) recognition. Hindi words work only when the recogniser writes them as Latin or Devanagari text.
- Ambiguous times such as "8 baje" are read as 8pm.
- No password reset.

## Licence

No licence has been chosen yet. Add one before publishing (for example MIT).
