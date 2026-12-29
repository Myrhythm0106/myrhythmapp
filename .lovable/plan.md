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

## Testing and practical daily-use readiness

Approval authorises implementation and verification, not a claim that the whole app is already dependable for daily use.

**Practice testing gate:** complete the fixes above, pass the focused tests and public browser walkthrough, and confirm a clean build. This makes the fictional preview ready for the owner's iPhone review, not a substitute for real reminders.

**Daily-use pilot gate:** check the real signed-in journey on an iPhone:
1. Sign in, finish or skip the welcome, and reach Home without overlapping or repeated guidance.
2. Record a short consenting test conversation, save it, reopen it after refresh, and check the summary, agreed/asked steps and optional source wording against the recording.
3. Accept one step, schedule it, and verify that the conversation and diary show the same saved date/time after refresh. Move it and use Undo; both views must remain consistent.
4. Receive the scheduled reminder on the iPhone, including an actual email from the verified domain when email is chosen. Confirm the provider's result and ask the owner to confirm inbox arrival; an accepted send alone is not proof of inbox delivery.
5. Mark the step Done from the relevant surfaces; confirm it closes in the diary and conversation, no longer prompts as open, and reverses correctly with Undo.
6. With two consenting accounts, verify Support Circle sharing off/on, private-item masking and removal of access.

Record pass, fail or not checked for each gate in the roadmap in Build mode. Fix failures within the approved scope; report additional work needed for any separate real-app defect rather than claiming the practice fixes repaired it.

Until these checks pass, use the app for a small, low-stakes pilot alongside existing reminders. Do not rely on it alone for medication, medical instructions or time-critical commitments. These checks do not certify clinical suitability or organisational endorsement.

**Paid-launch gate:** separately verify registration → card → account access and cancellation before inviting paying users. That is not a prerequisite for testing a practice reminder, but it is a prerequisite for claiming the paid journey is ready.

## Technical details
Extend the existing discovery storage helpers or add a small practice-state helper beside them. Store fictional practice state locally, not in the app's real calendar or user records. Lift discovery practice state into `LaunchDiscover` and pass it to the two preview surfaces; retain independent browser-only state for landing examples. Validate stored values and match them to the active example. No schema, authentication, real reminder timing or delivery changes are needed for these fixes.

## Other task still open
Reminder emails remain a separate unfinished task. The current sender uses Resend and `noreply@myrhythmapp.com`; its key is configured. The website domain is connected, but that does not verify it for email. The Resend connection request was cancelled before execution, so provider verification and delivery have not been checked in this turn. Resume that connection and inspect the sending domain before changing any email setup; externally hosted DNS records need the domain owner's action where required.

In Build mode, add the practice fixes, email-access dependency and daily-use readiness checks to the current roadmap before implementation. No app files or roadmap were changed in Plan mode.
