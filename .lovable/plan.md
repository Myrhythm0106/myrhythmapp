# Landing opening wording

Replace only the opening paragraph on `/launch/landingpage` with:

> MyRhythm helps you keep track of appointments and what you agreed to do. Whether you’re rebuilding after a brain injury, living with a long-term condition, or simply have a full life, you choose what to do next and when to be reminded.

Keep the headline, Get Started and Log In actions, connected conversation preview, and every other section unchanged.

## Check
- View the landing page at phone and desktop sizes.
- Confirm the complete paragraph is readable, with no clipping or sideways overflow.
- Confirm Get Started still opens the three-question preview.

## Technical details
- Change the opening paragraph in `src/components/mvp/MVPCore4C.tsx`, which `LaunchLanding.tsx` renders.
- No changes to behaviour, styling, data, payments or schema.
