# Reminders that bring the memory back

## The differentiator

A calendar tells you when. MyRhythm shows what you agreed to do and why, and lets you choose what happens next.

The two cards show this by themselves. No claims about what calendars cannot do.

## What is there today

- The preview at the end of the three questions shows the step, a suggested time and the line "Reminder 10 minutes before". That is exactly what a calendar shows.
- The reminder card inside the app already has the memory-friendly stages (Getting ready, It's time, Did this happen?) with Done, Snooze and Can't make it, but it shows only the title, time and people. It does not say which conversation the step came from.
- The reminder email says "Heads up! ... Don't forget!" with emoji headings, plus the date and time. It carries no context and is off the MyRhythm voice.

## What changes

### 1. The preview shows the difference at first glance

The example becomes two cards for the same moment: a plain calendar alert next to (on a phone, above) a MyRhythm reminder.

```text
See what you agreed to do and why.

 A CALENDAR ALERT           MYRHYTHM
 (quiet, grey)              (white card, teal line, full colour)

 13:00                      It's time · Friday 13:00
 Call clinic                Call the clinic about your results
                            You spoke with the nurse on Tuesday:
                            "I'll call on Friday."

                            [ Done ]  [ Later ]  [ Not today ]

                            Done, later or not today. You choose.
```

- Headline: "See what you agreed to do and why." Nothing else above the example.
- Wording uses "agreed" and "You spoke with", never "promised".
- No line under the calendar card and no statement about what calendars lack; the cards carry the contrast.
- Under the MyRhythm card: "Done, later or not today. You choose."
- The step, the person and the made-up quote follow the chosen starting path (seven paths); the time follows the chosen best time of day.
- The answers are shown for recognition only; nothing to try. "Made-up example. Nothing is added or sent." stays.
- The current illustration and the "Reminder 10 minutes before" line are removed from this card. The button, price line and folded "Read your blueprint" stay as they are.

### 2. Inside the app, the reminder card gives the context

Only after sign-in. When a diary item came from a recorded conversation, the card adds one quiet line saying when the conversation took place, with the existing "original words" disclosure on tap. The original words appear only if they are still stored and the signed-in person has access to that conversation; otherwise the line stays without a quote. Items added by hand look as they do now. Stages, answers and timing stay unchanged.

### 3. Emails and lock-screen alerts stay private by default

Rewrite the reminder email in the MyRhythm voice: the step and its time, then one button, "Open MyRhythm to see the details". No conversation titles, names or quotes in emails or notifications. Remove emoji headings and "Don't forget". Same sending rules and timing.

### 4. Checks

- Tests for the preview reminder content across the seven paths and three times of day, and for the email wording (never "Don't forget", never includes a conversation title, a name or a quote).
- Walk the preview on phone, tablet and desktop for both offers, including refresh, Privacy and Start over.
- Check the in-app card with a linked and an unlinked diary item.

## Technical details

- `src/launch/onboarding/discovery.ts`: extend `buildDiscoveryExample` with `purpose`, `spokeWith` and `spokenWords` per path, plus the bare `calendarTitle`; update `discovery.test.ts`.
- `src/pages/launch/LaunchDiscover.tsx`: replace the card with a two-column grid (stacked under `sm`): a muted calendar alert and a static reminder mock using the same heading as `ReminderCard` (`It's time`), launch tokens and non-interactive answer chips; remove the illustration import if unused.
- `src/launch/reminders/useReminderEngine.ts` and `ReminderCard.tsx`: include `extracted_action_id` in the selected columns and reuse the existing action-origin disclosure, which verifies the action-to-meeting link and respects removed transcripts; first step is confirming the engine's column list and that component's props.
- `supabase/functions/send-scheduled-reminders/index.ts`: replace `getPersonaMessage` with one plain builder, no lookup of conversation data, then redeploy. The mark-sent-only-after-delivery rule is untouched.
- No schema change.

## Optional ideas

- A "Have ready" line on reminders, taken from the conversation summary, once this contrast is agreed.
