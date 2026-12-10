# Carry the lighter four-colour look across the whole app

## Where things stand
- Done: the Diary, and the top banner on the 9 screens that share it (soft ivory, emerald headings, tan line).
- Still heavy dark green or green-to-teal blends: Continuity report (and its PDF), the MYRHYTHM letter bar, the You-Are-Here dial, the Welcome page, the "Who are you using MyRhythm for?" page, Home, the My first loop card, the resume banner and the continuity ribbon.
- Kept on purpose: emerald on welcome steps 2, 4, 6 and 8 (your request) and the deep emerald My Vision in ACTion block.

## What changes
Each screen above moves to the same balance:
- Emerald: headings, finished items, selected states
- Burnt orange: the main button and actions
- Tan/gold: thin lines and your best hours
- Teal: today and anything from a conversation
- Ivory and white cards with fine borders instead of dark slabs

Only colours and surfaces change; wording, buttons and how things work stay the same.

## Checks
- Screenshot each screen on phone and desktop before and after
- Text stays easy to read (contrast) on every card
- App checks and tests pass

## Technical details
Replace `bg-gradient-to-* from-emerald/launch-ink/teal`, `bg-emerald-800/900` and `bg-launch-ink-deep` surfaces with `bg-launch-ivory`/white plus `border-launch-gold/30`, keeping launch theme tokens; leave LaunchInduction emerald steps and LaunchCommitmentBanner Vision block unchanged.
