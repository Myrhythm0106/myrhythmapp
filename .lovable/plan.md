# A light, executive daily page you enjoy opening

## What I found
When you first open the app each day, a "new day" welcome covers the whole of Home. It is still solid deep green from edge to edge. The earlier pass missed it, and it is what you see on /launch/home. No other screen in the app is fully teal or emerald. The Vision block stays deep emerald, as you chose earlier.

## 1. The daily welcome becomes a calm morning briefing
- Light ivory background with a soft sunrise wash in gold and a hint of teal. Emerald headline, dark readable text.
- It reads like an executive briefing: the date, "Good morning, name", then three short lines: what's on today, the one thing that matters most, and what's already done.
- One orange button, "Start my day". A quiet "Show me more" link opens the detail.
- The wording, timing and once-a-day rule stay the same.

## 2. Home reads like a calm executive dashboard
- At the top: a greeting and one sentence that says how you're doing, such as "3 things today, 1 done. You're on track."
- A row of three clear tiles, each in its own colour: Today (teal, time), Follow-through (emerald, done), Circle (gold, people). Each tile shows one number and one word. Tap a tile to open its detail.
- Below the tiles: "Your one priority now", with Done, Snooze and Record beside it.
- Everything else (yesterday, tomorrow, other priorities, Vision) stays folded under "See more" and opens only when you tap it.
- A small progress line closes the page: "Step by step, you're building the life you choose."
- Lots of white space, white cards on a near-white page, at most three choices in view, large tap areas.

## 3. A microphone that's always one tap away
- A round orange microphone button floats just above the bottom tabs on every signed-in page, and on the daily welcome too.
- One tap opens recording, with the usual short consent note shown first. It never records silently.
- While you're recording, the button shows a gentle pulse and the running time, so you always know it's on. Tap it again to stop and go to the review.
- It stays out of the way of the page content and the You-Are-Here dial, and is large enough to tap easily on a phone.

## 4. You're in control, every moment
- The wording puts you in charge. It says "You've got 3 things today. You choose what comes first," never "You missed" or "Overdue."
- You can move, snooze or let go of any item in one tap, and Undo is always offered. Nothing changes without your say.
- A small "My day, my way" control lets you set the day to Full, Lighter or Just one thing. Home adjusts to match.
- Small wins are shown with a quiet tick and "Done, people can count on you." There's no confetti or pressure.
- A clear "Saved" line confirms that every change has stuck, so you never wonder.

## 5. Checks and rules
- I'll open Home and the daily welcome at phone and computer sizes to confirm nothing is fully teal or emerald and that each tile opens its detail.
- I'll save two rules for future pages: no full-screen teal or emerald except Vision, and the daily page always shows a summary first with detail on tap.

## Technical details
- `src/index.css` `.day-open*`: cream background, low-opacity gold/teal wash, emerald ink text tokens, light hairline.
- `src/launch/daily/DayOpenWelcome.tsx`: three-line briefing from data it already loads, orange primary button and a link to Home detail. Logic unchanged.
- `LaunchDashboard` / Home presentation: summary sentence, three `LaunchCard accent` tiles (teal/emerald/gold) that link to the existing diary, follow-through and Circle views. Existing priority, Done/Snooze and `PriorityDetailSheet` handlers are reused. Counts come only from records already loaded, with nothing new stored.
- Floating mic: one shared component in `LaunchLayout`, safe-area aware, routing to the existing Record flow (`/launch/memory-bridge` capture start). It reuses the existing recorder and consent, with no second recording path. It is hidden on Record itself.
- Add the rules to AGENTS.md and the dispersed-palette memory. Add both tasks to roadmap.md.
