<p align="center">
  <img src="docs/banner.png" alt="Housekeeper: Just say it. Home handles it." width="100%">
</p>

<p align="center">
  <a href="https://housekeeper-eight.vercel.app"><b>Try the live app</b></a> ·
  <a href="https://youtu.be/1OoFjP1vsao"><b>Watch the demo (2:46)</b></a> ·
  <a href="docs/pitch-deck/Housekeeper-pitch-deck-A-classic.pdf">Pitch deck (PDF)</a> ·
  <a href="#run-it-locally">Run it locally</a> ·
  <a href="#how-it-works">How it works</a>
</p>

<p align="center">
  <a href="https://github.com/shreyanshu18/housekeeper/actions/workflows/ci.yml"><img src="https://github.com/shreyanshu18/housekeeper/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/tests-233%20passing-1F7A4D" alt="233 tests passing">
  <img src="https://img.shields.io/badge/API%20keys-none%20needed-14284B" alt="No API keys needed">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-F0B94D" alt="MIT licence"></a>
</p>

# Housekeeper

**A voice-first task manager for the whole family.** Say one sentence, in English or Hinglish, and Housekeeper saves the task, gives it to the right person, sets the time and reminds them. No forms, no email, no paid AI service.

> "Remind Rohan to buy milk this evening, and remind Mum to call the doctor tomorrow at 10am"
> → two tasks, two owners, two times, saved with Undo.

## Demo

[![Watch the Housekeeper demo on YouTube](https://img.youtube.com/vi/1OoFjP1vsao/maxresdefault.jpg)](https://youtu.be/1OoFjP1vsao)

## Why

In most homes one person carries the remembering: the milk, Dadi's medicine, the electricity bill. India's Time Use Survey 2024 found that women spend **289 minutes a day** on unpaid domestic work, against **88 minutes** for men ([ORF summary](https://www.orfonline.org/expert-speak/underlining-the-work-that-women-do-findings-from-time-use-survey-2024)). Family WhatsApp groups bury reminders, and to-do apps ask for forms that grandparents and busy parents skip.

Housekeeper moves that remembering onto a shared board that anyone in the family can simply talk to.

## What it does

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/pitch-deck/screenshots/speak-two-4.png" width="190" alt=""><br><b>Two jobs, one sentence</b><br><sub>Names and times light up as it hears them</sub></td>
    <td align="center" width="25%"><img src="docs/pitch-deck/screenshots/speak-hinglish-saved.png" width="190" alt=""><br><b>Speaks like your home</b><br><sub>"Dadi ko khana banana hai 9 baje raat" → Cook food for Dadi, 9 PM</sub></td>
    <td align="center" width="25%"><img src="docs/pitch-deck/screenshots/clarify.png" width="190" alt=""><br><b>Asks only when needed</b><br><sub>Rules, habits and the lightest day come first</sub></td>
    <td align="center" width="25%"><img src="docs/pitch-deck/screenshots/board.png" width="190" alt=""><br><b>One board for the home</b><br><sub>Progress, a week calendar, every task with an owner</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/pitch-deck/screenshots/week-thursday.png" width="190" alt=""><br><b>See the week</b><br><sub>"What's on Thursday?" Clashes are flagged</sub></td>
    <td align="center"><img src="docs/pitch-deck/screenshots/reminder.png" width="190" alt=""><br><b>It speaks first</b><br><sub>Reminds the right person before it's due</sub></td>
    <td align="center"><img src="docs/pitch-deck/screenshots/family.png" width="190" alt=""><br><b>Fair and clear</b><br><sub>What each person handles, and why</sub></td>
    <td align="center"><img src="docs/pitch-deck/screenshots/receiver.png" width="190" alt=""><br><b>Share one task</b><br><sub>Anyone can finish it from a link, no account</sub></td>
  </tr>
</table>

- **Voice first.** One tap on the mic. Several tasks per sentence. Fillers like "um" are dropped, and a sentence split by a pause is joined back together.
- **English, Hinglish and Devanagari.** "Rohan को 8 बजे खेलने जाना है" becomes *Go to play* for Rohan at 8 PM. Family words such as *dad*, *mummy* and *dadi* map to the right person.
- **Change things by voice.** "Move the electricity bill to tomorrow", "make it 7pm", "give it to Mum", "mark it done", "delete it". Every change can be undone.
- **Teach the house rules.** "From now on, Rohan does the milk." Rules are shared by every phone in the family.
- **Everything has an owner.** It uses the name you say, then a rule, then who usually does it, then whoever has the lightest day, and only then asks one question.
- **Built for a family.** Invite each person with a one-use link on WhatsApp or by text, with their name ready. Everyone sees *Everyone* or just *Mine*.
- **Works offline.** Tasks are saved on the phone and synced later. A daily summary can be read aloud.
- **No email, no keys.** An account is just a family name and a password. Sentence understanding runs on the device with our own rules, not a paid AI API.

## Try it

Open **https://housekeeper-eight.vercel.app** in Chrome or Edge (Android or desktop) or Safari, tap **Get started**, choose a family name and password, and tap the mic. Try:

- `Remind Papa to pay the electricity bill tomorrow at 6pm`
- `Dadi ko khana banana hai 9 baje raat`
- `Dadi ko dawai leni hai 9 baje raat`
- `From now on, Rohan does the milk`
- `What's on Thursday?`

## How it works

```mermaid
flowchart LR
  A["🎙️ Speech<br/>(browser, en-IN)"] --> B["Clean up<br/>fillers, 7 p.m. → 7pm,<br/>join fragments"]
  B --> C{"Command<br/>or new task?"}
  C -- command --> D["Move · reassign · done ·<br/>delete · teach a rule · ask a day"]
  C -- task --> E["Parse<br/>title · owner · day · time<br/>English / Hinglish / Devanagari"]
  E --> F["Pick an owner<br/>name → rule → habit →<br/>lightest day → ask once"]
  D --> G["Save on the phone<br/>with Undo"]
  F --> G
  G --> H["Sync to the family<br/>(Fly.io + SQLite)"]
```

| Part | Built with |
| --- | --- |
| Web app | React 19, TypeScript (strict), Vite, React Router. Hosted on Vercel. |
| Speech | The browser's Web Speech API, English (India). Audio is never stored by Housekeeper. |
| Understanding | A rule-based parser in [`web/src/domain`](web/src/domain), with no network calls. |
| Sync server | Node 22 with its built-in SQLite. Scrypt password hashing, hashed access keys, rate limits. Hosted on Fly.io. |
| Screens | Generated from the design file by [`web/scripts/generate-screens.mjs`](web/scripts/generate-screens.mjs), so they match it exactly. |

## Run it locally

You need **Node.js 22 or newer**. No API keys, `.env` file or accounts are needed.

```bash
git clone https://github.com/shreyanshu18/housekeeper
cd housekeeper/web
npm install
npm run dev
```

Open the address it prints. The app talks to the live sync server by default. To run your own server too:

```bash
cd server
npm install
npm start                      # listens on http://127.0.0.1:8787
```

Then start the web app with `VITE_API_URL=http://127.0.0.1:8787` set.

## Tests and quality

| | |
| --- | --- |
| **200 web tests** | Sentence rules, Hinglish, voice capture, sync, screens, and an accessibility check (axe) of every design screen |
| **33 server tests** | The HTTP API, sign-in, family invites and rules, limits, account deletion |
| **CI** | Every push runs types, lint, tests and the build ([workflow](.github/workflows/ci.yml)) |

```bash
cd web && npm test && npm run check && npm run build
cd ../server && npm test && npm run typecheck
```

## Project structure

```
web/                 the app
  src/domain/        sentence parsing, Hinglish, owners, days and times (pure, tested)
  src/voice/         speech recognition hooks
  src/screens/       live screens built on the generated design screens
  src/store/         accounts, tasks and sync
  design-source/     the design's artboards
  scripts/           the design-to-React generator
server/              the sync API (Node, SQLite)
docs/                pitch decks, screenshots and the submission pack
```

<details>
<summary><b>More detail: accounts, data and sync, deployment</b></summary>

### Accounts

- An account is a family name (3 to 20 letters, numbers or underscores) and a password of at least 6 characters. No email.
- The same name and password on another phone shows the same tasks. Signing out removes them from that phone.
- Deleting the account removes its tasks and every sign-in on every device.
- There is no password reset, because there is no email.

### Data and sync

- Tasks live on the phone and sync to the account. Changes made offline go out when the phone is back online.
- Each change is stamped with a time never earlier than the newest the phone has seen, so a phone with a slow clock cannot lose its edits.
- When two phones change the same task, the later change wins. An edit made while a sync runs is kept. Deletions leave a marker so they reach other phones.
- A shared task link works for 14 days and shows only that task.

### Deploy your own

- **Web app on Vercel:** import the repository, set **Root Directory** to `web`, and deploy. Set `VITE_API_URL` to use your own server.
- **Sync API on Fly.io:** set `app` in `server/fly.toml`, then from `server/` run `fly apps create <name>`, `fly volumes create sync_data --region sin --size 1 --app <name>` and `fly deploy --app <name>`. Keep exactly one machine, since the database lives on one volume. Check `https://<name>.fly.dev/v1/healthz`.

### How the screens match the design

`web/design-source/` holds the design's HTML artboards. `npm run generate` turns each into a React component in `web/src/design/generated/`, keeping every style value. `web/scripts/screens.json` declares where live data goes (**slots**) and what buttons do (**actions**). The design's working name, "Ghar Saathi", is replaced with Housekeeper; the sync server's address still uses it.

</details>

## Known limits

- Reminders appear while the app is open. Notifications when it is closed are next.
- Speech recognition is English (India). Hindi works when the recogniser writes it in Latin or Devanagari script.
- An unclear time such as "8 baje" is read as 8 PM.
- No password reset, by design (no email).

## What's next

1. Install to the home screen, with notifications when the app is closed.
2. A pilot with 20 families, interviewed weekly.
3. Hindi speech recognition and more Indian languages.

## Licence

[MIT](LICENSE)
