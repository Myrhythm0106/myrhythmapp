# Make the practical help feel reassuring

## Aim

Keep the instant contrast, but make its personal benefit clear: less to hold in mind, a next step that is ready to return to, and control over what happens next. Do not add another feature, exercise or explanatory section.

## Refine the preview

1. Keep the user's exact headline: **See what you agreed to do and why.**
2. Add one short supporting line: **Less to hold in mind. Your next step is here when you need it.**
3. Keep the two cards and their made-up, path-specific example. Do not make claims about what calendar apps cannot do.
4. Keep **Done, later or not today. You choose.** and the non-interactive choice chips. No practice task or extra question.
5. Preserve the fictional example notice, folded written blueprint, offer-specific button and terms, and interruption recovery.
6. Make the Done chip emerald to match the established completion colour rather than the current purple; keep the real primary call to action orange.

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
- Keep the existing source-disclosure implementation and all reminder timing and response handlers unchanged.
- Add a focused test for native alert privacy. Re-run relevant tests and the six browser scenarios after changes.

## Acceptance

- One clear benefit sentence, no additional task or explanation.
- Agreed wording and choice-led closing line remain exactly as chosen.
- Both offers, refresh, Privacy return, Back and Start over still work.
- Invalid scheduler calls fail, authorised scheduler calls succeed, and no private conversation context appears in external alerts.
- Report separately what is verified by tests, what is checked in the browser and what still needs a real account or device.
