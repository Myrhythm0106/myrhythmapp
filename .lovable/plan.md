# Make the practical help feel reassuring

## Aim

Keep the instant contrast, but make its personal benefit clear: less to hold in mind, a next step that is ready to return to, and control over what happens next. Do not add another feature, exercise or explanatory section.

## Strategic scope and audience validation

This plan improves the memory-to-follow-through experience, not every brain-health, recovery or educational need. It is not a treatment plan or evidence of clinical benefit. Prioritise dependable reminders, immediate clarity and user control ahead of further polish or feature expansion.

Include all four requested groups in the usability checks:

| Group | Scenario | What to observe |
|---|---|---|
| Rebuilding after brain injury | Return to a clinic agreement after an interruption | The person identifies the next step and finds optional original words without reconstructing the conversation |
| Memory challenges | Revisit an unfamiliar diary action | The person understands its purpose and source, and does not need to repeat saved answers |
| Stress or overwhelm | Decide not to do a planned action today | The person can change the plan without pressure, confusion or losing the action |
| Students and learners | Follow through on a tutorial or coursework agreement | The person recognises the study task, its timing and optional support |

Use concrete, recognisable scenarios, not claims that a condition improves. Observe confusion, effort and the ability to resume as well as task completion. Report findings by group; do not generalise one person's success to everyone. Real-user sessions wait on participants the owner arranges and their consent.

## Refine the preview

1. Keep the user's exact headline: **See what you agreed to do and why.**
2. Add one short supporting line: **Less to hold in mind. Your next step is here when you need it.**
3. Keep the two cards and their made-up, path-specific example. Do not make claims about what calendar apps cannot do.
4. Keep **Done, later or not today. You choose.** and the non-interactive choice chips. No practice task or extra question.
5. Preserve the fictional example notice, folded written blueprint, offer-specific button and terms, and interruption recovery.
6. Make the Done chip emerald to match the established completion colour rather than the current purple; keep the real primary call to action orange.

## Original words and cognitive load

- Preserve the signed-in **Where did this come from?** disclosure and **Read in transcript** option. Original words require an accessible linked conversation, a retained transcript and a unique matching passage. Missing, removed or ambiguous quotes must have an honest unavailable state, never a reconstructed quote presented as original words.
- The real reminder keeps the next step and time visible first, with source detail on demand. No transcript text on first view or external alerts.
- On phones, keep the calendar comparison visually compact so it does not dominate the MyRhythm example or unnecessarily push the next button down. Keep the content and fair contrast, not another explanatory card.
- Check discovery and source disclosure for clear next steps, readable text, large controls and no lost place after interruption.
- Validate suitability with people experiencing stress, memory or cognitive challenges, and students or learners, before making a claim. Ask them to identify the next step, locate its source, choose what happens next and resume after an interruption without coaching. Record confusion and revise, not only task completion.

## Finish the approved reminder work

The preview contrast and source-disclosure code have been added. The prior turn's tests passed for 69 reminder/discovery rules and both offers at phone, tablet and desktop sizes. Those checks do not verify live reminder delivery or a signed-in reminder card.

The reminder sender was deployed with a service-role-only check, but the existing scheduled job does not use that credential. Its private scheduler update did not execute. Completing this is the first implementation step, before further presentation edits, so the schedule can call the sender successfully without allowing public visitors to trigger reminders.

- Complete the pending private scheduler credential setup and update the handler to use the existing service-only verification function. Never pass the service role key as a caller credential or expose it.
- Preserve the existing five-minute cadence and delivery-success-before-marking-sent rule.
- Verify the scheduled callback succeeds and a missing or invalid scheduler credential is refused, without sending test messages to real users.
- Keep conversation titles, names and quotes out of external alerts. Context and available original words stay behind sign-in and access checks.
- Finish the native alert privacy test and record that real-device delivery and the signed-in card remain unverified if no test session is available.

## Technical details

- `src/pages/launch/LaunchDiscover.tsx`: add the one supporting sentence and change only the Done example chip's semantic colour to the established launch completion colour.
- `supabase/functions/send-scheduled-reminders/index.ts`: replace the service-key caller comparison with a private scheduler header checked by the service-only `verify_reminder_scheduler` function already created.
- Complete the pending scheduler configuration change; no user-data or new table changes.
- Keep the existing source-disclosure implementation and all reminder timing and response handlers unchanged; add checks covering retained, removed, inaccessible and ambiguous original-word states.
- Add a focused test for native alert privacy. Re-run relevant tests and the six browser scenarios after changes.

## Acceptance

- One clear benefit sentence, no additional task or explanation.
- Agreed wording and choice-led closing line remain exactly as chosen.
- Both offers, refresh, Privacy return, Back and Start over still work.
- Invalid scheduler calls fail, authorised scheduler calls succeed, and no private conversation context appears in external alerts.
- Report separately what is verified by tests, what is checked in the browser and what still needs a real account or device.
- Do not claim suitability for cognitive challenges until the user-observation checks have happened; include students and learners and report each group separately.
