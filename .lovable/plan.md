# Reminders that bring the memory back

## The differentiator

A calendar tells you when. MyRhythm reminds you what was agreed, why it matters and what to do next, and stays with it until you answer.

That is the one idea every reminder should show at a glance, starting with the preview people see before they sign up.

## What is there today

- The preview at the end of the three questions shows the step, a suggested time and the line "Reminder 10 minutes before". That is exactly what a calendar shows.
- The reminder card inside the app already has the memory-friendly stages (Getting ready, It's time, Did this happen?) with Done, Snooze and Can't make it, but it shows only the title, time and people. It does not say which conversation the step came from.
- The reminder email says "Heads up! ... Don't forget!" with emoji headings, plus the date and time. It carries no context and is off the MyRhythm voice.

## What changes

### 1. The preview shows a MyRhythm reminder, not a calendar entry

Replace the time and "Reminder 10 minutes before" lines with one made-up reminder, drawn the way it appears in the app:

```text
Made-up example
"Call the clinic on Friday."

            With MyRhythm

  It's time · Friday 13:00
  Call the clinic
  You agreed this on Tuesday with the clinic nurse.
  Have ready: your appointment letter.

  [ Done ]   [ Later ]   [ Not today ]

  It stays here until you answer. No nagging.
```

- One line above the example: "A calendar tells you when. MyRhythm reminds you what you agreed and what to do next."
- The step, who it was agreed with and the "Have ready" line follow the chosen starting path (seven paths); the time follows the chosen best time of day.
- The three answers are shown for recognition only; nothing to try or work out. "Example only. Nothing is added or sent." stays.
- The button, price line and folded "Read your blueprint" stay exactly as they are.

### 2. The real reminder card says where the step came from

When a diary item came from a recorded conversation, the card adds one quiet line, "From your conversation on Tuesday 12 May", with the existing "original words" disclosure on tap. Items added by hand look as they do now. Stages, answers and timing stay unchanged.

### 3. The reminder email matches

Rewrite the email so it reads like the card: what the step is, when, which conversation it came from if any, and one button to open it and answer. Remove emoji headings and "Don't forget". Same sending rules and timing.

### 4. Checks

- Tests for the preview reminder content across the seven paths and three times of day, and for the email wording (never "Don't forget", includes the conversation line only when one is linked).
- Walk the preview on phone, tablet and desktop for both offers, including refresh, Privacy and Start over.
- Check the in-app card with a linked and an unlinked diary item.

## Technical details

- `src/launch/onboarding/discovery.ts`: extend `buildDiscoveryExample` with `agreedWith` and `haveReady` per path; update `discovery.test.ts`.
- `src/pages/launch/LaunchDiscover.tsx`: swap the teal box for a static reminder mock using the same headings as `ReminderCard` (`It's time`), launch tokens, non-interactive answer chips.
- `src/launch/reminders/useReminderEngine.ts` and `ReminderCard.tsx`: include `extracted_action_id` in the selected columns and reuse the existing action-origin disclosure, which verifies the action-to-meeting link and respects removed transcripts; first step is confirming the engine's column list and that component's props.
- `supabase/functions/send-scheduled-reminders/index.ts`: replace `getPersonaMessage` with one plain builder, look up the linked conversation title and date, then redeploy. The mark-sent-only-after-delivery rule is untouched.
- No schema change.

## Optional ideas

- A "Have ready" line on real reminders, taken from the conversation summary, once the preview wording is agreed.
