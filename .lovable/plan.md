# Lighten up Home

## Why it feels heavy now
Every part of Home is the same beige card with dark green writing, small grey-green capital headings and a dark green progress bar. With nothing changing colour from box to box, the page reads as one solid block of serious text.

## What changes (Home only)
1. **A brighter page.** The background goes from warm beige to a crisp near-white. Cards turn white with a soft shadow and a thin coloured line along the top, so the page breathes.
2. **Colour shared across the page, one per card:**
   - Today's greeting: a soft sunrise wash (very pale orange into ivory) and a small sun or moon icon for the time of day.
   - My priorities: orange accent (where you act).
   - Next up: teal accent, and the time shown in a teal pill.
   - Follow-through this week: the bar fills teal into emerald, and the number turns emerald once something is done.
   - No one walks alone: a soft gold accent with a warm people icon in a coloured circle.
   - Still open: pale teal, so it feels like a calm holding place rather than a list of failures.
   - The Vision card keeps its deep emerald, as you chose.
3. **The three numbers at the top** each sit in their own small coloured tile (orange, teal, gold) instead of three big dark numbers.
4. **Softer headings:** small capital headings become normal-case headings in the card's accent colour, each with a small icon.
5. **Warmer words where it's quiet:** "Nothing else booked today." becomes "Nothing else booked. Some space for me." The empty-day line gets a small leaf icon.
6. **A small sense of progress:** when a priority is ticked, it gets a brief soft check animation and "2 of 3 done" turns emerald.

Layout, buttons, order, content and how things work stay as they are. Max 3 choices, 56px taps and British English stay.

## Technical details
- Files: `src/components/launch/quiet/QuietHome.tsx` (the `card`/`label` constants become per-section accent variants), possibly `HomePriorities` for the tick animation.
- Add a page-level `--launch-paper` token (near-white) and a `--gradient-sunrise` in `src/index.css`; use existing tokens `brand-orange`, `launch-teal`, `launch-ink`, `launch-gold`. No raw colour classes.
- Check: signed-out view isn't possible, so verify with a temporary phone-sized harness at 390×844 and desktop at 1280, then remove it; build log check.
