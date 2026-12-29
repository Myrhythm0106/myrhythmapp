# Phone-first simplicity before watch support

## Verdict

MyRhythm has good usability foundations: clear bottom tabs, large main buttons, saved discovery answers, Done and Undo, and a Home view that can switch between At a glance and Detailed view.

It is not yet easy enough to claim that a 13-year-old can use the whole app independently. A phone-sized check at 390px found no horizontal overflow, but the first question presents seven full-width choices and the completed discovery screen is 2,177px tall. Home and Memory Bridge also introduce terms such as Follow-through, My Vision in ACTion, Waiting for a time, blueprint and MYRHYTHM snapshot before every person will understand them.

The target is not a childlike design or a separate teenage mode. It is one calm, adult interface that a first-time person aged 13 or over can understand without a guided explanation.

## Scope

Perfect the existing phone journey before any dedicated watch work:

Landing → three questions → welcome → Record → optional notes during recording → summary → choose a step → Diary → reminder → Done → Undo → find it again → optional Circle sharing.

No new watch app, new feature set, database change, medical claim or change to the seven distinct starting paths.

## 1. Define the first-use success test

Write one short task script using a test account and a scripted, non-sensitive conversation. A tester must be able to:

1. Answer the three opening questions and change an answer.
2. Start recording, find Notes while recording and use Catch me up.
3. Stop, save and identify what was said and the suggested next step.
4. Accept a step, choose or change its time and find it in Diary.
5. Mark it Done, undo that choice and find the original words where available.
6. Recognise that Circle sharing is optional and nothing is shared without their choice.

Record where the tester pauses, asks what a word means, chooses the wrong control or cannot recover. Do not treat a completed task with coaching as a pass.

## 2. Reduce the opening load

- Keep the three questions, their saved place, Start over and the optional Why we ask explanation.
- Keep all seven starting paths distinct, but reveal them in smaller batches rather than showing seven at once. Do not merge the paths into broad audience groups.
- Make the first results screen answer three things immediately: what MyRhythm does, what the person can try and what happens next.
- Keep the interactive preview, but show one stage at a time and leave the longer blueprint and practice detail folded until requested.
- Preserve the chosen offer and the person's place through Privacy, refresh and registration.

## 3. Replace specialist wording with everyday meaning

Use concrete verbs and short explanations on the core journey. Keep internal framework names and investor terminology out of first-use instructions.

Proposed user-facing changes include:

- Follow-through → Done this week or Steps completed, depending on the context.
- Waiting for a time → Not scheduled yet.
- My Vision in ACTion → What I am working towards.
- Read your blueprint → What your answers mean.
- Loop someone in → Share with someone I trust.
- Memory Bridge → Record a conversation as the instructional heading, while retaining the product name where needed.

Keep Record, Diary, Done, Circle, Catch me up, Show full words and Start over. They are concrete and understandable. Keep the established you/your and I/my voice rules.

## 4. Make Home easier to read at a glance

- Keep At a glance and Detailed view; the person explicitly values both.
- At a glance leads with today's next step, then a short day summary, optional Energy check-in and folded detail.
- Detailed view holds the fuller priority list, week view, Follow-through, Circle and Vision detail.
- Remove repeated explanations and duplicate controls rather than adding more guidance.
- Ensure every summary tells the person what tapping it will reveal.

## 5. Make Memory Bridge calm during and after recording

- Before recording: one obvious Record action, with Upload as the alternative.
- During recording: Pause and Stop stay clear. Notes while recording remains opt-in; when enabled, Catch me up is the main way to see recent key points without stopping.
- Keep full live words, personal notes and conversation format available without showing every explanation at once.
- Before saving: use the existing sensible default, with output choices and Circle sharing behind optional disclosures.
- After saving: lead with the summary and next steps. Accept, Decline, Choose a time and the original words must be easy to find and reversible where the existing rules allow.
- A live-words failure must never stop the recording, and provisional live notes must never become agreed actions automatically.

## 6. Apply the accessibility and recovery floor

Across the core phone journey:

- Body and instructional text at least 16px, with comfortable line spacing.
- Primary touch targets at least 56px and secondary targets at least 44px.
- WCAG AA text contrast, visible keyboard focus and meaningful screen-reader names.
- No clipped labels, horizontal scrolling or controls hidden behind hover.
- No more than three primary choices presented at once.
- Clear saved, failed, retrying and completed states.
- Undo or a safe way back after reversible actions; no silent failure or dead end.
- Reduced-motion support and a usable layout at 200% text zoom.
- No teenage mode, senior mode or accessibility label that separates people.

## 7. Verify with evidence, not an ease claim

### Automated and browser checks

- Test the discovery state, Home presentation rules, live-notes helpers and action/reminder rules alongside the existing test suite.
- Exercise the full core journey at 320px, 390px, 837px and 1280px widths.
- Check keyboard operation, screen-reader labels, expanded and folded content, error recovery, refresh, Privacy return, Done and Undo.
- Repeat the recording and Catch me up check on a real iPhone, including an interruption and screen lock.

### First-use testing

- Test with 5 to 8 people aged 13 to 17, with appropriate adult consent and no real medical or sensitive recordings.
- Include young people with different levels of confidence using apps; do not test only with technologically confident volunteers.
- Report each task separately: completed alone, completed with a hint, or not completed.
- Target: at least 80% complete each core task without coaching, and every tester can recover from a wrong or changed choice.
- Use the observed problems to make one further simplification pass before repeating the failed tasks.

## Acceptance for moving on to watch work

Do not start dedicated watch development until:

1. The core phone journey passes the automated and browser checks.
2. The real-iPhone recording journey has been checked.
3. The first-use test meets the task-completion and recovery targets.
4. No core screen requires understanding an unexplained internal term.
5. Reminder delivery and payment readiness are reported separately and honestly, rather than being implied by a usability pass.

## Boundary

This plan assesses whether a 13+ person can understand and operate the app. Making 13+ a supported account age is a separate decision requiring a review of the terms, privacy and consent journey for under-18s.

## Technical details

Expected presentation and test areas: `LaunchDiscover`, `discovery`, `LaunchConnectedPreview`, `LaunchInduction`, `QuietHome`, `HomeGlance`, `LaunchMemoryBridge`, `LiveReference` and their adjacent tests. Existing recording, processing, scheduling, completion and sharing handlers remain authoritative. No new router, backend, database schema or watch dependency is needed for this work.
