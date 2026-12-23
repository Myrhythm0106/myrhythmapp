# Reminders that bring the memory back

## The differentiator

A calendar tells you when. MyRhythm reminds you what was agreed, why it matters and what to do next, and stays with it until you answer.

That is the one idea every reminder should show at a glance, starting with the preview people see before they sign up.

## What is there today

- The preview at the end of the three questions shows the step, a suggested time and the line "Reminder 10 minutes before". That is exactly what a calendar shows.
- The reminder card inside the app already has the memory-friendly stages (Getting ready, It's time, Did this happen?) with Done, Snooze and Can't make it, but it shows only the title, time and people. It does not say which conversation the step came from.
- The reminder email says "Heads up! ... Don't forget!" with emoji headings, plus the date and time. It carries no context and is off the MyRhythm voice.

## What changes

### 1. The preview shows the difference at first glance

The example becomes a side-by-side contrast, so nobody has to read to see it. A faded, plain calendar alert sits next to (on a phone, above) a full-colour MyRhythm reminder for the same moment.

```text
Remember what you promised, not only when.

 A CALENDAR                 MYRHYTHM
 (grey, faded)              (white card, teal line, full colour)

 13:00                      It's time · Friday 13:00
 Call clinic                Call the clinic about your results
                            You promised the nurse on Tuesday:
                            "I'll call on Friday."

                            [ Done ]  [ Later ]  [ Not today ]

 Gone once dismissed.       Stays until you answer.
```

- Headline changes to "Remember what you promised, not only when." No other explanation above the example.
- The calendar side is deliberately bare: a time and two words. The MyRhythm side carries the three things a calendar cannot: what the step is for, who it was promised to and in which words, and simple answers.
- One closing contrast under each side: "Gone once dismissed." against "Stays until you answer."
- The step, the person and the quoted words follow the chosen starting path (seven paths); the time follows the chosen best time of day.
- The answers are shown for recognition only; nothing to try. "Made-up example. Nothing is added or sent." stays.
- The current illustration and the "Reminder 10 minutes before" line are removed from this card. The button, price line and folded "Read your blueprint" stay exactly as they are.

### 2. The real reminder card says where the step came from

When a diary item came from a recorded conversation, the card adds one quiet line, "From your conversation on Tuesday 12 May", with the existing "original words" disclosure on tap. Items added by hand look as they do now. Stages, answers and timing stay unchanged.

### 3. The reminder email matches

Rewrite the email so it reads like the card: what the step is, when, which conversation it came from if any, and one button to open it and answer. Remove emoji headings and "Don't forget". Same sending rules and timing.

### 4. Checks

- Tests for the preview reminder content across the seven paths and three times of day, and for the email wording (never "Don't forget", includes the conversation line only when one is linked).
- Walk the preview on phone, tablet and desktop for both offers, including refresh, Privacy and Start over.
- Check the in-app card with a linked and an unlinked diary item.

## Technical details

- `src/launch/onboarding/discovery.ts`: extend `buildDiscoveryExample` with `purpose`, `promisedTo` and `spokenWords` per path, plus the bare `calendarTitle`; update `discovery.test.ts`.
- `src/pages/launch/LaunchDiscover.tsx`: replace the card with a two-column grid (stacked under `sm`): a muted calendar alert and a static reminder mock using the same heading as `ReminderCard` (`It's time`), launch tokens and non-interactive answer chips; remove the illustration import if unused.
- `src/launch/reminders/useReminderEngine.ts` and `ReminderCard.tsx`: include `extracted_action_id` in the selected columns and reuse the existing action-origin disclosure, which verifies the action-to-meeting link and respects removed transcripts; first step is confirming the engine's column list and that component's props.
- `supabase/functions/send-scheduled-reminders/index.ts`: replace `getPersonaMessage` with one plain builder, look up the linked conversation title and date, then redeploy. The mark-sent-only-after-delivery rule is untouched.
- No schema change.

## Optional ideas

- A "Have ready" line on reminders, taken from the conversation summary, once this contrast is agreed.
