# Show relief and confidence through follow-through

## Goal
Make the discovery result show something useful being taken off the person's mind, rather than asking them to imagine the benefit from a process diagram. Lead with relief and confidence, not fear, dependency or promises of perfect recall.

## Confirmed current presentation
The first card shows generic Capture → Choose a time → Follow through icons and repeats selected answers. A separate fictional clinic example appears below the written blueprint. There is no interactive demonstration of completing the loop.

## Proposed experience
1. Keep “Your rhythm blueprint” as the page title. Replace the leading “Your rhythm, at a glance” card with **“One less thing to hold in mind”** and the line: “Here’s how MyRhythm can help you follow through. This is a made-up example, based on your answers.”
2. Put a single concrete example inside the illustration, not below it. Show three connected, readable stages using real page text alongside the existing artwork:
   - **What was agreed:** a short fictional quote suited to the selected path.
   - **Ready to review:** one clear step and a suggested Friday time corresponding to the selected Morning, Afternoon or Evening answer. Label it a suggestion, not a booked appointment.
   - **Help following through:** a sample reminder and an open step that can be marked done in the preview.
3. Make the third answer visibly affect what is emphasised:
   - Conversations: show the short summary and agreed step together.
   - Appointments: highlight the proposed diary time and reminder.
   - Unfinished things: highlight returning to the open step and completing it.
   Show one short reason, such as “You chose appointments and times, so this example brings the time and reminder into view.” No scores or inferred diagnosis.
4. Add **“Try marking done”** to the fictional step. On tap, show **“Done in this preview”**, with **Undo**. State visibly that nothing is recorded, added to a diary, reminded or shared. Keep the control optional; continuing never depends on trying it. Return to the resting preview on reload, without losing the three answers or current screen.
5. Close the example with a grounded benefit: “The agreement, next step and reminder stay together. You choose what happens next.” Do not claim the person has completed a real task or will never forget again.
6. Keep **Read your blueprint** underneath for the exact answer-to-support explanations. Remove the duplicate separate “How it works” example so the page gets clearer, not longer. Keep optional sharing separate and off by default.
7. Keep the existing offer, pricing, registration handoff, Privacy return, Back and Start over unchanged. Add no questions or sign-up hurdles.

## Fictional example direction
Use everyday commitments appropriate to all seven paths: clinic follow-up, return-to-work check-in, meeting follow-up, an everyday conversation, a family commitment, a tutorial follow-up and a care appointment. Label every example fictional. No private information is requested.

## Visual direction
An airy, executive-quality visual story, not a decorative infographic. Use white/ivory, orange for the next action, teal for timing, emerald for completion and restrained gold for optional support. Keep labels as live text, not baked into an image. Reuse the original illustration where helpful; no new image generation is required. Stack the stages legibly on phones.

## Technical details
- Change discovery presentation only, principally `LaunchDiscover.tsx` and the preview mapping in `discovery.ts`.
- Keep the demonstration state separate from saved discovery answers and registration data.
- Add focused mapping tests for all seven paths, three energy periods and three remembering choices. Test the preview completion/Undo state if extracted into a helper.
- Do not change real recording, scheduling, reminder, sharing or payment behaviour.

## Acceptance checks
- At a glance, the person sees the fictional commitment, the prepared step and how it can be followed through.
- Phone, current 837 × 555 viewport and desktop checks cover marking done, Undo, written disclosure and continuing without trying the example.
- Check both offers, refresh, Back, Privacy return and Start over preserve the established journey.
- Run relevant tests and review the latest app checks.
