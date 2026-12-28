# Lift the look of Home

## Goal
Home should feel warm, confident and worth opening every day, while staying light. No full-screen colour, no heavy slabs. The four brand colours each do one job and are visible at a glance.

## What changes on Home

1. **Your next step becomes the clear centrepiece**
   - Soft sunrise wash (warm peach fading to pale teal) behind the card instead of plain white.
   - A small orange icon badge and a slightly larger title, so the eye lands here first.
   - The orange button stays the one primary action.

2. **My Vision in ACTion gets its deep emerald back**
   - This card alone uses the deep emerald surface with ivory text and a gold hairline, as the one rich block on the page.
   - Stays compact (vision line plus today's step) and opens on tap, as now.

3. **Each card shows its job in colour**
   - A tinted round icon badge beside every card heading: orange for doing, teal for time, emerald for done, gold for people.
   - A soft colour wash fading from the top edge of each card replaces the hair-thin 3-pixel line, so cards no longer look identical.
   - Folded rows (Later today, Waiting on someone, Yesterday and tomorrow) get a small coloured dot and count chip so they read as part of the same family.

4. **Today's rhythm and Energy check-in feel alive**
   - Rhythm: the peak-hours band uses the gold wash, the current part of the day is highlighted in teal.
   - Energy check-in: three choices as tinted chips rather than plain outlines.

5. **Empty and finished days feel intentional**
   - Nothing planned: a calm sunrise panel with one line and the Record and See my day choices, instead of blank white space.
   - Everything done: an emerald tick moment with one affirming line, no confetti.

6. **Page ground**
   - A very faint warm gradient at the top of the page behind "Today, at a glance", fading to the existing near-white, so white cards lift off the background.

## What stays the same
- All wording, order of sections, pace controls (Full, Lighter, Just one thing), reminders, diary and every button's behaviour.
- The microphone, bottom tabs and You-Are-Here dial.
- Maximum three priorities, detail on tap.

## Checks
- View Home at phone (390 wide), your current size (837 wide) and desktop, on a day with items and an empty day.
- Confirm text contrast on the sunrise and deep emerald surfaces.
- Run the existing tests to confirm nothing else moved.

## Technical details
- `src/index.css`: add `.launch-card-hero` (sunrise wash), `.launch-card-vision` (deep emerald surface, ivory text), a top-edge accent wash variant for `.launch-card[class*="launch-accent-"]`, and a `.launch-badge` icon chip built on the existing `--accent-c` tokens. All HSL tokens, no raw colour classes.
- `src/components/launch/home/HomeNextStep.tsx`, `HomeRhythm.tsx`, `HomeEnergyCheckIn.tsx`: apply the new classes and badges; add the empty and all-done states in `HomeNextStep`.
- `src/components/launch/quiet/QuietHome.tsx`: icon badges in the shared `label`, accent classes on the three folded `details` rows, vision surface on the Vision card, faint page-top gradient.
- Presentation only: no changes to hooks, scheduling, reminders or data.
- Shared `.launch-card` changes apply across `/launch`, so Diary, Record and Circle pick up the same accent wash for consistency.

## Still needed from you before launch (not part of this change)
- Verify myrhythmapp.com in Resend so reminder and invitation emails are delivered.
- Connect Stripe so the card step can open.
- Publish, so the live site shows the latest version.
