# Record as the heart of MyRhythm, and a simpler app after the landing page

## What this achieves

1. Record (Memory Bridge) works the way Granola does at its core: open, record, get one clean write-up, find it again, ask it a question, and walk into the next conversation prepared.
2. Everything after the landing page follows one short, obvious path, so a new person sees the value within minutes and never wonders where to go.

## What I found today

- Record already has: record with pause, upload, notes while recording (Catch me up, key points, full words), a summary-first review, three formats (Everyday, Appointment, Work meeting), word search across saved conversations, optional Diary times and optional Circle sharing.
- Missing compared with Granola:
  - The notes you type during a conversation are saved beside the write-up, but are not woven into it.
  - You cannot ask a saved conversation a question.
  - There is no short brief before your next conversation with the same person or on the same topic.
  - The write-up cannot be copied or sent in one tap as a tidy document.
- After the landing page, the bottom bar has five places (Home, Record, Diary, Circle, Vision), but the You-Are-Here dial advertises 14 pages, including Capture, Commit, Calibrate and Celebrate as separate pages that overlap with Record, Diary and Home.
- The Record page itself is one very long screen that holds recording, uploading, quick notes and the full saved list together.

## Part 1: Record with Granola-style basics

Build in this order, each step usable on its own:

1. One write-up, your notes included
   - Your own typed notes are used when the write-up is made, so what you wrote and what was said become one document.
   - Lines that came from your own notes are marked "From my notes", so nothing is confused with what was said.
   - Layout: Summary, What I was asked or agreed to do, Key points, then Full words folded away.

2. Ask this conversation
   - A single box on a saved conversation: "Ask about this conversation".
   - Three ready questions, for example "What did I agree to do?", "What dates were mentioned?", "What should I ask next time?".
   - Answers come only from that conversation, quote the words they rely on, and say plainly when the answer is not there. Nothing is answered once the transcript has been removed.

3. Before my next conversation
   - On any saved conversation, and on a Diary item linked to one: "Prepare me".
   - Shows a short brief: what was agreed last time, what is still open, what is done.
   - Built from saved steps and their status, so it works even where the transcript has been removed.

4. Share the write-up
   - "Copy write-up" and "Send by email" on the saved conversation, in a clean document layout, with full words left out unless you choose to include them.

5. A calmer Record page
   - Top of page: one large Record button, the format choice, and "Notes while recording".
   - Upload and quick note stay as two small secondary options.
   - "My conversations" becomes its own tab on the same page, so the saved list never pushes recording down the screen.

## Part 2: A simpler structure after the landing page

```text
Landing
  -> 3 questions + sample
  -> Create account -> Add my card
  -> Home (short welcome, first time only)
       |
       +-- Record   capture a conversation, find past ones
       +-- Diary    what is happening and when
       +-- Circle   people I choose to involve (optional)
       +-- Vision   where I am heading
```

1. Five places, each with one job
   - Home: today and my next step.
   - Record: capture, write-up, past conversations.
   - Diary: the calendar and reminders.
   - Circle: optional support.
   - Vision: direction and goals.

2. Fold overlapping pages into those five
   - Capture opens Record.
   - Commit opens Diary (choosing times).
   - Calibrate becomes the Energy check-in already on Home.
   - Celebrate becomes the "Done" view inside Home.
   - Old links keep working and land in the right place.

3. A shorter dial
   - The You-Are-Here dial keeps the five places plus four helpers: My questions and snapshot, Profile, Settings, Help.
   - Everything else stays reachable by link but is no longer advertised.

4. Same page shape everywhere
   - Every page: a plain title, one line saying what it is for, one main action, details folded.
   - No more than three main choices in view on a phone.

5. First visit path
   - After the card step the first screen offers one action: "Record my first conversation" (or "Try with a sample" for people not ready to record).
   - The first-loop guide then follows the same five places in order.

## Checks before I call it done

- Tests for: notes merged and labelled, questions answered only from the conversation, brief built from saved steps, removed transcripts never quoted, old links redirecting.
- Phone checks at 320 and 390 wide plus desktop: Record page, saved conversation, dial, redirects.
- Clear statement of what still needs your own iPhone test (real microphone, lock screen).

## Not included

- A watch app (paused, as agreed).
- Changes to pricing, payment set-up or reminder email delivery.
- Searching by meaning rather than exact word.

## Technical details

- Merge notes: pass the saved notes (already in the recording's metadata) into `process-meeting-audio` and extend its write-up output with a source marker per line; render in `ReviewBriefing`.
- Ask: new function `ask-conversation` (signed-in caller, checks ownership, refuses when `transcript_deleted_at` is set), using the Lovable AI Gateway; answers are not stored.
- Prepare me: pure helper under `src/launch/` reading `extracted_actions` and status for the linked `meeting_recordings` row; no AI call needed for the first version.
- Share: reuse the existing exporters folder for a plain document and the existing email sender.
- Record page: split `LaunchMemoryBridge.tsx` presentation into Record and My conversations tabs; recorder and processing handlers stay in the page, as the current rule requires.
- Navigation: update `src/launch/routes.ts` (advertised paths), add redirects for the four folded pages, keep `LaunchNav` unchanged; record the change in AGENTS.md.
- No database changes are needed for the first version.

## Optional ideas

- Keep a short history of questions asked per conversation.
- Folders or tags for conversations (for example Health, Work, Family).
