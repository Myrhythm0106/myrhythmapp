# Memory Bridge repairs: reminders first, then the original words

## Goal

A step agreed in a conversation is reminded on time, stops reminding once it is done, and can show the words it came from. Nothing else about Memory Bridge changes.

## What I confirmed today

Reminders for conversation steps
- The sender stops on every run with "column action_reminders.tone does not exist". It asks for a field the table does not have.
- 92 reminders are waiting and none has ever been sent. 61 belong to 9 open steps (one person). 31 belong to 4 steps that already have a completion date.
- The oldest is from 23 August. Sending them all once the fault is fixed would mean up to 92 late notices at once.
- The sender does not treat a completion date as finished, so those 31 would go out for work already done.
- Its schedule calls it with the public key and the sender does not check who is calling.

Reminders for diary items
- The sender runs and finds 18 waiting each time, and sends none. All 18 are for diary items whose time has passed, so their sending window closed. 4 of them are for items already done.
- No diary reminder has ever reached the app's notice list, and email is still refused until the sending domain is verified.
- An older schedule (every 5 minutes, public key) is still running beside the private one. It is turned away each time and does nothing useful.
- Not confirmed: why those 18 were missed at the time. The first step below tests a fresh one to find out.

Original words
- All 97 saved steps have empty original words, and all 97 still have their transcript available.
- The step that pulls actions out of a conversation never asks for the words each one came from, and never saves them.
- The summary card field is empty on every conversation, but no screen reads it. The summary on the review screen comes from elsewhere, so this needs no fix.

## Part 1: Reminders

1. Prove the diary reminder path with a fresh item
   - Create a test diary item a few minutes ahead with a 15-minute reminder, let the scheduler run, and read the result.
   - If it does not arrive in the app, fix the cause found before going further.

2. Repair the conversation-step sender
   - Remove the missing field so it stops crashing.
   - Treat a step as finished when it has a completion date, is archived, or its diary item is closed.
   - Mark a reminder as sent only after the notice was saved, matching the diary sender.
   - Keep the reminder action-first: what to do and when, with Done, Later or Not today. No conversation titles, names or quotes outside the signed-in app.

3. Clear the backlog without a flood
   - Do not send the 92 late reminders or the 18 expired diary reminders.
   - Close the reminders on finished steps and on diary items whose time has passed.
   - For each of the 9 open steps, keep one calm "Still open" notice in the app rather than several late ones. The steps themselves stay exactly as they are.

4. Lock both schedules to the private scheduler
   - Make the conversation-step sender check the same private scheduler token as the diary sender.
   - Move its schedule to that token and remove the old public-key schedule.

5. Check the app shows these notices
   - Confirm the signed-in Home and reminder card pick up a conversation-step notice, and wire it to the existing reminder card if it does not.

## Part 2: Original words

1. Ask for the words at the source
   - When actions are pulled out, also ask for the short passage each one came from.
   - Save it only when it appears in the transcript word for word. If it cannot be matched, leave it empty rather than guess.

2. Fill in the 97 existing steps
   - Match each saved step back to its transcript through one server-side pass, with the same word-for-word rule.
   - Report how many were matched and how many were left empty.

3. Keep the existing rules
   - The words stay optional and folded, shown only on tap.
   - They are hidden once a transcript has been removed.
   - Steps marked as guidance or suggestions are still never labelled as agreed.

## Checks before I call it done

- Tests for: finished steps never remind; a reminder is only marked sent after delivery; a quote is only kept when found in the transcript.
- A live run of each sender, reading its result and the saved notices.
- A phone-width check that the reminder card and the "what was said" line appear correctly.
- A recount of waiting reminders and of steps with original words.

## What still depends on you

- Reminder emails stay blocked until the sending domain is verified with the email provider. In-app reminders do not depend on this.
- A real iPhone check after the fix: place one step in the diary and confirm the reminder appears.

## Technical details

- `supabase/functions/send-action-reminders/index.ts`: drop `tone` from the select and payload; add `completion_date` to the finished check; update `sent_at` only on successful insert or when retired; verify `x-reminder-scheduler` through `verify_reminder_scheduler`; switch to the shared CORS import.
- Cron: `cron.unschedule` job 1 (`send-scheduled-reminders`, public key) and job 2 (`send-action-reminders-every-15m`); reschedule the action sender with the Vault-held token like job 3. Run through data SQL, not a migration, because the URL and token are project-specific.
- Backlog: data update on `action_reminders` and `event_reminders` (set `sent_at` or `is_active = false` for expired rows); one `cross_device_notifications` row per open action. No schema change.
- `supabase/functions/extract-acts-incremental/index.ts`: add `source_quote` to the tool schema and prompt; normalised substring check against the transcript before mapping it into the insert.
- Backfill: a one-off, scheduler-token-guarded mode of the extraction function (or a small dedicated function) that fills `source_quote` for existing rows; removed or disabled afterwards.
- Known mismatch to respect (from project notes): the signed-in reminder rules and the two senders decide "may remind now" separately. This plan aligns the finished check only; sharing one rule across all paths is a larger change I can offer afterwards.
