# Change the landing heading to "the whole day"

## What changes

One sentence on the landing page, in the closing section above the Founding Member buttons.

Current:
> You do not need to hold the whole plan in your head.

New:
> You do not need to hold the whole day in your head.

Nothing else moves. The photos, the "What you can expect" chapters, the practice preview after the three questions, the buttons and the price line all stay exactly as they are.

## Why this reads better

"the whole day" is what a person actually carries with them: appointments, names, the thing they promised to do. "the whole plan" is a word about the app. The new line speaks in the person's own terms.

"The whole day (or project)" was considered and not chosen. The parenthetical makes a person stop and work out which word applies to them, and "project" is a work word in a section about carrying everything. The day already contains the project.

## How it is checked

- Confirm the new sentence appears once and the old wording is gone.
- Open the landing page at phone width (320px and 390px) and desktop width, and read the heading in place with no sideways scrolling.
- Run the project's test suite and confirm the build is clean.

## Technical details

- Single text edit at line 371 of `src/components/mvp/MVPCore4C.tsx`, inside the closing `h2` of the Founding Members section.
- No test currently asserts this sentence, so no test needs updating.
- No other file contains this sentence. The other "in your head" lines in the app (discharge bridge, persona journey copy) are different sentences and stay untouched.

## Note

An earlier check flagged that the landing no longer names "Cognitive Continuity", which a older memory rule asked for. You settled this when you chose to keep the landing in plain language, so it stays plain.
