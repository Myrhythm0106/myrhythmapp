# Proving the 58% to 100% claim: three measures, one evidence pack

## What you asked for

Proof that the MVP addresses 88% to 100% of the early challenges people face after discharge following a brain injury, measured three ways: challenges covered, people who benefit, and better follow-through.

## The honest starting point

- Measure 1 (challenges covered) can be produced now as a first, founder-scored version. It becomes proof only once people outside MyRhythm have agreed the list and the scores.
- Measures 2 and 3 need real people using the app over several weeks. Nothing built today can stand in for that. This plan sets them up so the numbers can be collected properly.
- Until each measure is met, the wording stays "designed to help". No percentage goes on the landing page, deck or pitch before its measure is passed.

## Measure 1: Challenges covered (target 58% or more)

What it means: of the everyday challenges people face in the first weeks after discharge, the share MyRhythm meaningfully supports.

1. Build one list of post-discharge challenges from published sources (Headway discharge, memory, fatigue and ongoing-care guidance, plus the sources already cited in the project documents), each with its link.
2. Split the list into two honest groups:
  - Life-ready challenges an app can support (remembering what was said, turning instructions into steps, acting at the right time, managing a fluctuating day, getting back on track after an interruption, involving trusted people).
  - Clinical-ready challenges outside the app's role (medication decisions, physical rehabilitation, home safety, personal care, urgent support). These stay visible and count as not covered.
3. Score each challenge on a three-level scale:
  - Designed to help (the feature exists)
  - Works in a checked task (passed a real test)
  - Benefit seen in daily life (reported by pilot participants)
4. Report two percentages side by side: coverage of the life-ready gap, and coverage of all post-discharge challenges. The 58% target applies to the life-ready gap, which is the Clinical-Ready vs Life-Ready philosophy. The whole-list figure is shown too so nothing is hidden.
5. A challenge only counts towards 58% at "works in a checked task" or higher.
6. Independent agreement: the list and scores are reviewed by at least 3 survivors, 2 caregivers and 1 rehabilitation professional. Their changes are recorded, not smoothed over.

## Measure 2: People who benefit (target 58% or more)

What it means: of recently discharged people who use MyRhythm for four weeks, the share who report a defined practical benefit.

- Benefit is defined before the pilot starts: the person answers "easier" to remembering what was said or following through, and completed at least one full loop (conversation captured, step accepted, reminded, done).
- Uses the 30-day reflection already in the app (easier, the same, harder for remembering and for following through), plus one short question on feeling in control.
- Everyone who starts is counted, including people who stop. Withdrawals are reported.
- Suggested first pilot: 10 to 15 people within 12 months of discharge, with consent, alongside their usual reminders.

## Measure 3: Better follow-through (target 58% or more)

What it means: the share of agreed steps that get completed, compared with the person's own starting point.

- Baseline: in week one, each participant notes how many of their agreed steps from recent appointments they completed without the app (a simple count on a one-page sheet).
- Weeks two to four: the app's own figures for steps accepted, completed, moved, and left open.
- Two results reported: the share of steps completed in the app (target 58% or more), and the change against each person's own baseline.
- Stated plainly as a before-and-after comparison in a small group. It shows promise, not cause.

## What I will build once approved

1. An evidence document (docs/discharge-evidence-pack.md) holding the sourced challenge list, the two groups, the scoring scale, the first founder-scored coverage figure, and a clear "not yet independently agreed" label.
2. A coverage calculation with a small test, so the percentage always comes from the scored list and cannot be typed in by hand.
3. A printable one-page review sheet for survivors, caregivers and a rehabilitation professional to agree or change the list and scores.
4. A pilot pack: plain-English consent wording, the week-one baseline sheet, the four-week check-in questions, and a results table with places for participant numbers and withdrawals.
5. A check of each "works in a checked task" score against the tests already recorded in the roadmap. Anything still waiting (reminder emails arriving, two-account Support Circle check, iPhone recording) stays at "designed to help".
6. A short "what we can say today" section with approved wording for each stage of proof.

## What only you can do

- Invite the reviewers and the pilot participants.
- Finish the three outstanding checks that hold scores back: verified reminder email, the signed-in iPhone walkthrough, and the two-account Support Circle test.

## Guardrails

- Follows the existing claims rules: confidence, identity, behaviour and quality of life only. No medical, recovery or readmission claims.
- Follows the research charter: counts and coarse bands only, never recordings, transcripts, names or step titles.
- No change to the app's screens, wording or behaviour in this piece of work.

## Technical details

- New files only: docs/discharge-evidence-pack.md, docs/discharge-pilot-pack.md, src/launch/evidence/dischargeCoverage.ts and its test.
- The coverage module holds the challenge list as data (id, group, source link, proof level) and exports the two percentages; the test asserts that out-of-scope items count as not covered and that only "checked" or "observed" levels count towards the target.
- No database, sign-in or edge function changes. Pilot follow-through counts are read later from existing saved steps and diary items, within the charter's Tier A signals.

## Optional ideas

- A private founder-only evidence page showing the live scorecard.
- Saving the 30, 60 and 90-day reflections to the account (they are kept on the device today) so pilot answers can be gathered without asking people to send screenshots.