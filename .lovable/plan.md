# Keep practice reminders reliable and predictable

## Outcome
People can try the fictional reminder, change their mind and return after an interruption without losing the latest version. This is practice only, never a real diary entry or email.

## Confirmed findings
- Discovery saves the question answers and current question, but `SampleReminder` holds its time, completion and owner only in temporary screen state.
- `Later` offers only Friday times. `Not today` immediately changes the display to tomorrow, while the task remains inside `Your Today`.
- The conversation source currently appears only inside the optional agreement disclosure.
- The connected five-stage preview also holds scheduling, completion, sharing and stage in temporary screen state. It is separate from the practice reminder, so the two can show different versions of the same example.

## Changes in order
1. **Save the latest practice action.** Add validated, versioned browser-only practice state tied to the chosen example. Restore the selected date/time, completion, owner, sample scheduling/sharing and current preview stage after refresh or a Privacy visit. Preserve Undo across those interruptions. Keep question answers and selected offer intact.
2. **Keep one example consistent.** Have the connected preview and reminder read the same practice task, so changing a time or marking it done updates both. Keep landing examples isolated from discovery and from each other.
3. **Make date changes explicit.** Replace `Later` with `Choose day and time`, opening a compact date/time choice with Save and Cancel. Replace `Not today` with `Move to tomorrow`; show the destination day/time before tapping it and keep Undo visible afterwards. Cancel changes nothing.
4. **Separate days.** Label the fictional starting day clearly. Show today's practice task only under Today, and a moved task under Tomorrow or its chosen date. Completion stays attached to that task and date, not a freshly generated default.
5. **Give context without extra reading.** Place a short line such as “From your call with the nurse on Tuesday.” directly beneath the task, adapted to each fictional conversation. Leave the full wording under `What was agreed?`.
6. **Explain practice saving once.** Use “Saved in this browser for practice only. Nothing is added to your diary or sent.” Show a truthful alternative if browser storage is unavailable; do not claim saving succeeded.
7. **Make Start over complete.** Clear discovery practice state, Undo history and answers together, restore the initial question and defaults, preserve the selected offer, and confirm the reset.

## Checks
Add focused tests for:
- 10:00 changed to 15:00 survives restore.
- Done survives restore and a Privacy return.
- Undo restores the previous date, time and completion state after restore.
- A different chosen date appears under that date, never Today.
- Move to tomorrow advances one day, including month/year boundaries.
- Cancel leaves the saved task unchanged.
- Start over clears practice state and answers without changing the offer.
- Invalid or unavailable storage falls back safely without a false saved message.
- The connected preview and reminder share the latest task; unrelated examples remain separate.

Check the actual public journey on an iPhone-sized screen and desktop: questions → preview → change to 15:00 → refresh → Done → Privacy → return → Undo → choose another date → Start over. Check source lines, folded full wording, button labels and no sideways scrolling. Read the build check after the final edits.

## Technical details
Extend the existing discovery storage helpers or add a small practice-state helper beside them. Store fictional practice state locally, not in the app's real calendar or user records. Lift discovery practice state into `LaunchDiscover` and pass it to the two preview surfaces; retain independent browser-only state for landing examples. Validate stored values and match them to the active example. No schema, authentication, real reminder timing or delivery changes are needed for these fixes.

## Other task still open
Reminder emails remain a separate unfinished task. The current sender uses Resend and `noreply@myrhythmapp.com`; its key is configured. The website domain is connected, but that does not verify it for email. The Resend connection request was cancelled before execution, so provider verification and delivery have not been checked in this turn. Resume that connection and inspect the sending domain before changing any email setup; externally hosted DNS records need the domain owner's action where required.

In Build mode, add these practice fixes and the email-access dependency to the current roadmap before implementation. No app files or roadmap were changed in Plan mode.
