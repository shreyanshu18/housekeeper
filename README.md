# Housekeeper

Say a household task and it gets done. Housekeeper is a voice-first home task manager for families: say "Remind Papa to pay the electricity bill tomorrow at 6pm" and the task is saved, assigned, and dated. Tap a checkbox to finish it, say "delete the milk task" to remove it.

This repository is the web app. Its screens are generated from the design source, so every screen matches the design exactly.

## Run it

Requirements: Node.js 22 or newer.

```powershell
cd web
npm install
npm run dev
```

Open the printed local address. Voice input works in Chrome, Edge and Safari. Browsers without speech recognition get the typing screen instead.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, click **Add New > Project** and import the repository.
3. Set **Root Directory** to `web`. Vercel detects Vite; the build command is `npm run build` and the output directory is `dist`.
4. Deploy. `web/vercel.json` rewrites deep links such as `/board` to the app.

## What is in the app

| Journey | Screens |
| --- | --- |
| First run | Welcome, microphone, family, confirm family, invite, first task |
| Everyday | Board, speak, working, saved, one question, fixed by voice, type a task |
| Tasks | Task detail, delete, repeat |
| Family and settings | Week view, suggestion, morning summary, reminder, family, how I assign, settings, language |
| Receiving a task | Message, task link, auto reassigned, done, link expired |
| Problems | Mic blocked, not understood, offline, error |
| Optional | Account (name and password, kept in this browser) |

Live screens: Board, Speak, Working, Saved, Type a task, Task detail, Delete, Repeat, and Account. Everything else shows the design exactly, and its links work.

## How the design is matched

- `web/design-source/` holds the design's HTML artboards, copied from the design file.
- `web/scripts/generate-screens.mjs` converts each artboard into a React component. It keeps every inline style value exactly and turns links between artboards into routes.
- `web/scripts/screens.json` lists the screens and their routes. Live regions are declared there as **slots** (content replaced at runtime, with the design's content as the default) and **actions** (click handlers).
- `web/src/design/generated/` is the output. Regenerate with `npm run generate`. Do not edit it by hand.

The design calls the app "Ghar Saathi"; the name is changed to Housekeeper in the generated copy.

## How it works

- Tasks are stored in the browser (`localStorage`). No account or server is needed.
- Sentences are parsed by a rule-based parser (`web/src/domain/parseTask.ts`): owner, day, time and title. Multiple tasks in one sentence are split (`splitSentence`).
- Voice uses the browser's built-in speech recognition (`web/src/voice/useSpeech.ts`).
- The account is optional. It stores a salted SHA-256 hash of the password in this browser only.

## Tests and checks

```powershell
cd web
npm test          # parser, formatter, splitting and commands (25 tests)
npm run check     # TypeScript, strict mode
npm run build     # type check and production build
```

## Limits

- Data stays in one browser. Other family phones do not see the tasks yet.
- The receiving links (message, task link, reassigned, done, expired) are shown as designed but do not send anything.
- Onboarding screens show the design's sample family and do not record what is said.
- Screens are 390 px wide, as in the design. Phones narrower than that scroll sideways.

## Repository layout

```
web/                 the Housekeeper web app (deploy this folder)
  design-source/     design artboards (HTML)
  scripts/           generator and screen list
  src/design/        generated screens and design tokens
  src/screens/       live screens and the account screen
  src/domain/        parser, formatting, commands, splitting, tests
  src/store/         local data store
  src/voice/         speech recognition hook
legacy/              earlier prototype: Expo app and sync server (not used by the web app)
```

## Licence

Add a licence before publishing (for example MIT).
