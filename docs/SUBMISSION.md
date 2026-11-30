# Housekeeper: submission pack

Everything to copy into the hackathon form.

## The four items

| Item | What to submit | Status |
| --- | --- | --- |
| Code on GitHub (public, starts without secret keys) | https://github.com/shreyanshu18/housekeeper | Public. A fresh clone builds and the server starts with no keys. |
| YouTube demo (public or unlisted, up to 3 minutes) | Upload one file from `deliverables/` | **You need to upload it.** |
| Pitch deck (PDF: problem, users, dependencies, launch plan) | One PDF from `docs/pitch-deck/` | Ready. Pick one. |
| Live link (optional bonus) | https://housekeeper-eight.vercel.app | Live. |

## Pick one deck

| File | Style | Use it when |
| --- | --- | --- |
| `docs/pitch-deck/Housekeeper-pitch-deck-A-classic.pdf` | Problem, solution, users, product, comparison, dependencies, launch plan (11 slides) | You are not sure. This is the safe choice. |
| `docs/pitch-deck/Housekeeper-pitch-deck-B-story.pdf` | A day with one family (15 slides) | Judges care most about users and impact. |
| `docs/pitch-deck/Housekeeper-pitch-deck-C-technical.pdf` | Voice pipeline, architecture, tests, limits (10 slides) | Judges are engineers. |

`Housekeeper-pitch-deck.pdf` is the older deck. Do not submit it.

## Pick one video

| File | Length | What it shows |
| --- | --- | --- |
| `deliverables/Housekeeper-demo-A-full-tour.mp4` | just under 3 minutes | Every part of the app |
| `deliverables/Housekeeper-demo-B-a-day-at-home.mp4` | shorter | A family's day, the main features |

The `deliverables/` folder stays on this computer; it is not in git.

Both videos show the real app running against a local copy of the server. The narration is a computer voice (Microsoft neural Indian voices in video A, Windows voices in video B), and the spoken commands are scripted: the text is fed to the app in place of the microphone. The videos say so on screen. If judges expect live voice, record 20 to 30 seconds of yourself using the mic on the live site and add it at the start (YouTube Studio or Clipchamp can join clips). Keep the total under 3 minutes.

## Form text

**Project name:** Housekeeper

**Tagline:** Just say it. Home handles it.

**One line:** A voice-first task manager that lets a family add, assign and finish household tasks by talking, in English or Hinglish.

**Short description (about 50 words):**
Housekeeper turns one spoken sentence into household tasks with the right person and time. It understands English and Hinglish, asks only when it cannot tell who should do something, keeps the whole family in sync, works offline, and needs no email or paid AI service.

**Long description:**
In most homes one person remembers everything: the milk, the medicine, the electricity bill. India's Time Use Survey 2024 reports that women spend 289 minutes a day on unpaid domestic work and men 88.

Housekeeper moves that remembering into a shared board anyone can talk to. Say "Remind Rohan to buy milk this evening, and remind Mum to call the doctor tomorrow at 10am" and two tasks are saved, assigned and timed, with Undo. Say "Dadi ko khana banana hai 9 baje raat" and it becomes "Cook food for Dadi" at 9 PM. If no one is named, it uses the family's rules, who usually does the job and who has the lightest day, and asks one question only when it still cannot tell.

Families join with one-use invite links. A single task can be shared with someone who has no account. A week view warns about clashes, a daily summary can be read aloud, and reminders open before a task is due while the app is open.

**Who it is for:** families who share household work: the person who coordinates, grandparents who would rather speak than type, and children or helpers who only need their own jobs.

**How it is built:** React 19, TypeScript and Vite on Vercel. A Node 22 server with SQLite on Fly.io. Speech-to-text uses the browser's Web Speech API (English, India). Understanding sentences is our own rule-based parser, so there is no AI API and no key. Screens are generated from the design file. 196 web tests and 33 server tests run in CI.

**What it depends on:** the browser's speech recognition (typing works without it; Chrome and Edge send audio to their own recognition service), Vercel, Fly.io, and open-source libraries.

**Challenges:** people pause mid-sentence, mix Hindi and English, and say names in many ways ("dad", "Papa"). We join split fragments, map family words to members, and rewrite spoken Hinglish into clean task titles.

**What is next:** notifications when the app is closed, install to home screen, Hindi recognition, and a pilot with 20 families.

**Known limits (say them if asked):** reminders appear only while the app is open; speech recognition is English (India); times like "8 baje" are read as 8pm; there is no password reset because there is no email.

## YouTube

**Title:** Housekeeper: run your home by talking (voice-first family task manager)

**Description:**

```
Housekeeper is a voice-first task manager for families. Say a task and it is saved, given to the right person and timed. English and Hinglish.

Live app: https://housekeeper-eight.vercel.app
Code: https://github.com/shreyanshu18/housekeeper

This demo shows the real app. Narration is a computer voice and the spoken commands are scripted for the recording.
```

Set visibility to **Unlisted** or **Public**. After uploading, open the link in a private window to check that it plays.

## How judges can run it

Node.js 22 or newer. No keys or `.env` file.

```
git clone https://github.com/shreyanshu18/housekeeper
cd housekeeper/web
npm install
npm run dev
```

This uses the live server. To run the server too, see the README.

To try the live app: open it in Chrome, tap **Get started**, choose a family name and password, and tap the mic.

## Likely questions

**Is this just a to-do app with a mic?** The work is in what happens after the words: several tasks per sentence, Hinglish, picking an owner, fixing things by voice, and sharing with a family.

**Why no AI model?** No cost, no keys, predictable behaviour, and the parsing runs on the phone. The trade-off is that unusual phrasing may not be understood; then it asks, or you type.

**Is voice data stored?** Housekeeper does not store audio. The browser's speech service processes it.

**How would it make money?** Not decided or tested. One option is a free family plan with a paid plan for larger households.

**Has anyone used it?** Not yet in a study. The pilot targets in the deck are targets, not results.

## Before you press submit

- [ ] Try the live site on your phone with your real voice: add one task, one Hinglish task, and mark one done.
- [ ] Watch the video you chose from start to end, with sound.
- [ ] Upload it to YouTube and paste the link into the form.
- [ ] Attach one deck PDF.
- [ ] Paste the GitHub and live links.
- [ ] Optional: choose a licence (the README says none is chosen yet).
