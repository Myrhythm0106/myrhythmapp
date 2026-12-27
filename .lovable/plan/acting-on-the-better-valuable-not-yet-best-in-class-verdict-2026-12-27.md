# Acting on the "better, valuable, not yet best in class" verdict

## 1. Strategic verdict

The review is fair on direction and partly out of date on detail.

- It tested the live site, and the live site is behind the version in the editor. The live preview still shows the old "Said / Planned / Reminded" list with "Call the clinic on Friday" for everyone. The editor version already has a different made-up example for each of the seven paths, the calendar-versus-MyRhythm comparison, "What was agreed?" on tap, and Done / Later / Not today. None of that has been published.
- The central point still stands after that correction: the preview shows the difference, but nobody can try it. The choices are pictures, the time cannot be changed, and nothing lands in a sample Today.
- The strongest position for MyRhythm is the one the review names: the whole journey after a real conversation, easier on a hard day, with the person in control. That is the North Point, so no change of direction is needed. The work is to let people feel it in the first minute and to prove the parts that are currently promises (reminders arriving, access being taken back).
- "Best in the market" should not be claimed yet, and the app does not need that claim to be worth using.

## 2. Findings checked against the app today

| Review finding | Status now | Evidence |
|---|---|---|
| Place is kept on refresh and Privacy return | Confirmed working | Saved draft and return link in the questions screen |
| All seven paths show the clinic example | True on the live site only | Live site serves the old preview; editor version has seven examples |
| Context-rich reminder not visible | True on the live site only | Present in the editor version, unpublished |
| Cannot change the sample time, answer the reminder or see it land in Today | Confirmed | The three choices are labelled "not interactive" |
| ADHD + "unfinished things" gets a new task, not a pick-up | Confirmed | Example step depends on path only; the answer changes one sentence |
| Stressed path shows anchors, not "one thing now, the rest can wait" | Old version on live; editor example is still a single family task, without "what can wait" | |
| Supporter path treats the supporter as the person supported | Confirmed | The supporter example is the supporter's own task; nothing shows what they see, what stays private, or how access is taken back |
| Energy question only offers Morning, Afternoon, Evening | Confirmed | Three options, each mapped to a fixed three-hour window |
| Get Started led to the paid Founding route | Likely cause found, to reproduce | With no offer in the address, the app reuses the last offer saved on that device; an earlier tap on Founding Member carries over. The preview and register screen also show only one offer |
| Signed-out Home link returns to sign-in | Not located yet | No Home link found on the questions, privacy or register screens; needs a signed-out walk-through of every public page |
| Correcting a wrong owner or date | Exists, not re-tested | Editable owner and date fields in conversation review |
| Removing a supporter | Exists, not re-tested | Remove sets the member to revoked; shared diary reads go through the permission check |
| Lock-screen content | Email carries no titles, names or quotes; a real phone alert is unchecked | |
| Reminders arrive | Not working | The test to annabelaaron@yahoo.com was refused: the myrhythmapp.com sending domain is not verified with Resend |

## 3. Priorities, in build order

### Priority 1: Make the preview something you do, not read
1. The three choices on the sample reminder become real taps, on the device only: Done shows a calm "Done" with Undo; Later lets you pick another made-up time; Not today moves it without any sense of failure.
2. A small "Today" strip under the card shows the sample step landing there and changing as you tap. Still clearly marked made-up; nothing is saved or sent.
3. The example follows both answers:
   - Returning to work: a handover with one agreed task and due date.
   - Busy working life: a meeting step with its owner shown and editable.
   - ADHD or "things I started": picks up a step already begun, not a new one.
   - Stressed or overwhelmed: one thing that needs you now, with "These can wait" folded beneath.
   - Studying: one tutor instruction turned into a revision step.
   - Brain injury: adds "what to have ready" behind the existing tap.
   - Supporting someone: shows the supporter's view: what they can see, what stays private (shown as Busy), and that the other person can take access back at any time.

### Priority 2: A kinder energy question
- Add "It varies" and "Choose later" to the three existing answers. Neither assigns a time window; the preview then says "You pick the time" and the register line drops the best-time wording.

### Priority 3: Clear offer before sign-up
- Plain Get Started always opens the free 14 days, whatever was tapped on an earlier visit. Only the Founding Member button selects Founding.
- The preview shows both choices together, each with pounds sterling and the first charge date written out (for example "First charge: 10 January 2027, £10"), with the one that was clicked preselected.

### Priority 4: No surprises on the questions screen (already proposed, not built)
- One short line before Question 1 on what to expect, an optional "Why we ask" on each question, and Start over that returns to the top with a visible confirmation.

### Priority 5: Prove the promises
1. Reminders arriving: needs the myrhythmapp.com sending domain verified in Resend (owner step), then a real reminder to your address, checked on a phone lock screen.
2. Supporter access: with a second test account, share the diary, confirm private items show as Busy, remove the supporter, confirm they see nothing.
3. Correcting a captured action: change owner and date in a conversation review and confirm the Diary matches.
4. Signed-out walk-through of every public page at phone and desktop size to find and fix the Home link that leads to sign-in.

### Priority 6: Publish
- Publish once Priorities 1 to 4 are checked, so reviewers and testers see the current version.

## 4. Out of scope for this plan
- Honest labels on the assessment snapshot (awaiting your yes from the earlier message).
- Removing the old unauthorised reminder schedule (needs owner permission).
- Any "best in market" wording.

## Technical details
- `src/launch/onboarding/discovery.ts`: extend `buildDiscoveryExample` to vary by path and slip (new fields: `ready`, `canWait`, `owner`, supporter view rows); add discovery-only focus answers `varies` and `later` kept separate from `FocusWindow` so saved settings and `suggestSlots.ts` are untouched (no focus is saved at sign-up for those answers). Bump the draft version so older drafts restore safely. Update `discovery.test.ts`.
- `src/pages/launch/LaunchDiscover.tsx`: local state for the sample reminder (status, time), Today strip, both-offer selector, intro line, "Why we ask", Start over scroll and status message.
- `src/launch/onboarding/startPlan.ts`: `planFromSearch` stops falling back to the saved plan on the discovery entry (explicit `plan`/`intent` only, default trial); add a tested helper for the first charge date from `FREE_TRIAL_DAYS`. Card step keeps its own switch; also apply the small noted fix so switching there updates the address.
- `src/pages/launch/LaunchRegister.tsx`: tolerate a missing focus in the saved-rhythm line.
- No database, edge function or schema changes. Verification in Priority 5 uses the existing reminder sender and Circle RPCs.
- Checks: targeted vitest suites, then browser walk-through of all seven paths at 390, 1092 and 1280 widths, signed out.
