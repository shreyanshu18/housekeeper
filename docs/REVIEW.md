# Housekeeper: review and ratings

Reviewed before and after this round of work. Scores are out of 10, from a review of the code, the running app, the screens and the pitch deck.

| Area | Before | After | Why |
| --- | --- | --- | --- |
| Accounts and sign-in | 1 | 7 | Real accounts with a name and password (no email). Sign in on any phone to see the same tasks. Sign out, delete account, and a clear message for wrong passwords, taken names and offline. Missing: password reset (not possible without email, by design) and two-step sign-in. |
| Sync across devices | 0 | 7 | Tasks sync through the live API. Offline changes wait on the device and go out when back online. Edits made during a sync are kept. Covered by tests, including two simulated devices against the real server. |
| Working features | 6 | 7 | Voice and typing capture, board, task detail, delete, repeat, undo all work on real data. Still missing: the "Mine / Everyone" switch, and the invitation links. |
| Design fidelity | 8 | 8 | Screens are generated from the design source, so styles match exactly. Two fixed sample texts were replaced with real data. Some design-only screens (family, settings, week, reminders, summary) still show sample content. |
| Code quality | 6 | 7 | Data rules live in pure, tested functions (taskModel, sync). Server and web share the same rules. Still missing: a linter and component tests. Generated screens are large. |
| Robustness | 5 | 7 | Error boundary with a recovery message. Expired sessions are cleared. Offline is handled. Sign-out clears this device's data. Still missing: automated browser tests in CI. |
| Accessibility | 5 | 6 | Forms have labels and error messages linked to their fields. Many design screens still use links without text labels, and there is no automated accessibility audit. |
| Responsiveness | 4 | 7 | Narrow phones scale the design to fit, so nothing scrolls sideways. |
| Pitch deck | 6 | 7 | Rewritten to match what the app does now. Adds product screenshots. Stale claims (no sign-in, no sync) are removed. Launch plan is marked as a plan. |

## What was improved

1. Real accounts: name and password, no email. Optional for trying the app, required for syncing.
2. Sync API on the live server, with browser access, account deletion and a repeat setting that syncs.
3. Pages that need an account redirect to sign-in and return to the page afterwards. Redirects only go to pages inside the app.
4. A rebase step so edits made while a sync runs are never lost.
5. Clock floor so a phone with a slow clock still wins its own edits.
6. Board greeting and hero note show real data. The Saved subtitle describes the real owners.
7. Scale-to-fit on narrow phones; error boundary; Vite and TypeScript pinned to stable versions.
8. Tests: 54 web tests (rules, sync, two devices against the real server) and 26 server tests.

## Round 3: fixed

- **Mine / Everyone switch** now works. Each person chooses who they are on the account page; Mine shows that person's tasks.
- **Sharing a task by link.** The sender makes a link from a task (it syncs the task first). The receiver opens it with no account, sees the design's task-link screen, and marks the task done. The sender sees it done on their phones. Links last 14 days, and the receiver sees only the task and the name it was sent to.
- **Receiving screens** use the real task: the greeting, the title and the done message. Expired and unknown links show the design's expired screen.
- **Lint and CI.** ESLint with TypeScript and React Hooks rules runs clean. A GitHub Actions workflow runs the web checks (types, lint, tests, build) and the server checks (types, tests) on every push and pull request.
- **Tests:** 55 web tests (including the share-link round trip) and 28 server tests (including expiry and unknown links).
- **Bugs found while fixing:** a rule that matched every folder called `data` (it would have hidden the source code) and a local database file that nearly got committed. Both fixed.

## Round 4: real screens instead of sample content

- **Week, Family, Settings, Languages, Summary, Reminder, Suggestion and Clarify** now show and change the family's real tasks. Each one replaces a design view that showed sample names and tasks.
- **Settings** do what they say: reminders, the morning summary, and quiet hours (the Reminder screen waits until quiet hours end). Sign-out works from there.
- **Summary** reads the day aloud with the browser's speech.
- **Suggestion** offers the open task nobody has, given to the person with the lightest load. The rule is tested.
- **Onboarding** takes the real family names. Invite-only design views redirect to the start, so no sample content is shown.
- **Task detail** shows "Due soon" only when it is true.

## Still open (in priority order)

1. The welcome screen's illustration shows example tasks. It is marketing art, not app data. The "How I assign tasks" page is explanation text.
2. The receiver page's header still reads "Sharma family" (fixed design text).
3. Speech input works in Chrome, Edge and Safari only. English only.
4. No password reset. A forgotten password means the account cannot be recovered from this app.
5. Accessibility audit not yet run. Many design screens still use links without text labels.
