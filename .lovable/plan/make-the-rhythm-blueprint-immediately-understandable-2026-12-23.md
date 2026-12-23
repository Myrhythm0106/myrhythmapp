# Make the rhythm blueprint immediately understandable

## Aim
People should recognise their own answers and understand the suggested support without remembering the questions or working out what “anchors” means. Add no questions or steps.

## Confirmed current behaviour
- The preview labels three sentences “Your three daily anchors”.
- The energy answer appears twice, as a time card and an anchor.
- The starting-path answer does not contribute to the displayed anchors.
- Support Circle appears as a general optional suggestion, not something the person asked for.

## Changes
1. Replace “Your three daily anchors” with “How MyRhythm helps you”. Keep “Your rhythm blueprint” as the page title.
2. Present three short, clearly connected rows:
   - **What matters to you:** show the exact starting-path answer, followed by one practical, non-medical example appropriate to that path. Describe it as an example, not a conclusion about the person.
   - **When you have most energy:** show Morning, Afternoon or Evening exactly as selected. Explain that this helps suggest times for important steps. Do not present fixed clock hours as if the person chose them.
   - **What you want help remembering:** show the exact third answer, followed by one concise sentence explaining the matching help: conversation summaries, appointment reminders or returning to unfinished steps.
3. Remove the separate, repeated best-time card. Keep optional sharing as a quiet, separate line: “You can include people you trust. Sharing stays off unless you choose it.” Do not imply this came from an answer.
4. Keep the fictional spoken-word → planned-step → reminder example, visually separate from the person's answers. Describe the time and reminder as sample suggestions, not saved commitments or guaranteed settings.
5. Preserve the offer, registration button, Back, Start over, saved answers and Privacy return. No changes to registration, payment, scheduling or actual reminder behaviour.

## Technical details
- Update the preview presentation in `LaunchDiscover.tsx` and the shared blueprint output in `discovery.ts` as needed.
- Reuse the exact answer labels so the questions and blueprint cannot drift apart.
- Keep saved discovery values and their registration handoff unchanged.
- If personalised mapping changes, add focused tests covering all seven paths, three energy choices and three remembering choices. Verify optional sharing is independent of answers.

## Checks
- Walk through the preview on phone and at the current 837 × 555 size, plus desktop.
- Verify the selected answers and their matching help are understandable together, with no duplicate energy explanation.
- Check refresh, Back, Privacy return and Start over still preserve or clear the right state and keep the offer.
- Run relevant tests and review the latest app checks.
