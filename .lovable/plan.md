# Lighten the full-screen "new day" welcome on Home

## What I found
The earlier pass lightened the Home page itself, induction and the #IChoose statement. It missed one screen: the "new day" welcome that covers the whole of Home the first time you open the app each day (date line, "Good morning, name", today's summary). It is still painted solid deep green from edge to edge, with pale text. That is what you see on /launch/home.

I also checked the rest of the app for other full-screen teal or emerald fills. None remain: other dark green uses are small (the logo tile, the dial button, small badges), plus the Vision block, which stays deep emerald by your earlier choice.

## The change
- The new-day welcome becomes light: ivory background, a soft sunrise wash (warm gold and a touch of teal at the edges), emerald headline, dark readable body text.
- Its buttons follow the colour jobs: burnt orange for the main "Start my day" action, teal only as a small accent for time.
- Same wording, same timing, same once-a-day behaviour. Nothing else on Home changes.
- Then I open Home on phone and computer sizes to confirm no screen is fully teal or emerald, and save the rule "no full-screen teal or emerald, except the Vision block" so it holds for future pages.

## Technical details
- `src/index.css` `.day-open` block: swap `--day-open-ink` background to `--launch-cream-light`, rewrite `.day-open-wash` gradients to gold/teal at low opacity, change `.day-open-ivory*` text helpers to emerald ink tones and `.day-open-hair` to a light line.
- `src/launch/daily/DayOpenWelcome.tsx`: adjust button classes to orange primary / outlined secondary; keep logic untouched.
- Add the rule to AGENTS.md and to the dispersed-palette memory.
