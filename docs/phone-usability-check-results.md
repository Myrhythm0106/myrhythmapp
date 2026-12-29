# Phone-first simplification: checked and still to prove

## Checked in the development app

- 270 tests pass across 36 files, including separate discovery paths, three-choice batches, saved question/place, practice persistence, action/source rules and reminder stages.
- The opening journey passed at 320×740, 390×844, 837×595 and 1280×1800: smaller answer batches, refresh on a batch and Question 3, fictional preview, Done/Undo, Privacy return, sharing state, Founding offer persistence, Start over, keyboard activation and 200% text zoom.
- Actual Home and recording controls passed in an isolated browser with fictional props at the same four sizes: one Home disclosure open at a time, Energy check-in/Undo, Done/Undo, live-notes opt-in, three recent points with earlier points folded, source words, full words, mark, pause, unavailable/retry states, keyboard activation and 200% text zoom.
- Visible actions in those checked surfaces had at least 56px height. The live-notes switch is labelled by its larger tap area. Its row wraps without sideways scrolling at enlarged text sizes.
- Latest platform checks report build OK.

The isolated recording checks supply simulated live words and callbacks. They do not prove a microphone connection, provider latency, saved recordings, authenticated scheduling, background recording or message delivery.

## Presentation changes

- Seven distinct starting paths remain available in batches of up to three. Five energy answers remain in smaller batches too.
- Discovery starts its results with one fictional conversation stage rather than another large heading, illustration and five navigation choices.
- Home retains At a glance, Detailed view and optional Energy check-in. The summary follows the next step before the Energy check-in on a phone.
- Plain headings include Not scheduled yet, Done this week, What I am working towards, Record a conversation and What your answers mean.
- Full recording privacy, personal notes, earlier live points and full live words remain available on request.
- Circle remains optional, with explicit control over sharing. Diary and Vision headings now describe what the person can do.
- Focus visibility and reduced-motion rules are present for Launch surfaces. The core first-use surfaces use readable instruction sizes and wrap-safe controls. No formal WCAG conformance claim has been made.

## Still to prove

1. Full signed-in journey: this user-managed authentication setup cannot supply a sandbox session. No credentials were requested or altered. Real Home, Record → saved summary → Diary → reminder → Done/Undo and Circle permissions need owner-controlled accounts.
2. Real iPhone: microphone, Catch me up delay, screen lock, app switching, interruptions and recording recovery.
3. First-use ease: 5–8 consenting testers aged 13–17, appropriate adult consent, fictional conversation only. Use `docs/phone-first-use-test.md`; record results per task and retest failures.
4. Supporting under-18 accounts: separate terms, privacy and consent review. A 13+ usability target is not permission to offer accounts to minors.
5. Reminder emails, payment readiness and two-account Circle checks: not changed or cleared by this presentation work.

Dedicated watch development remains deferred. The current Help instructions still describe recording on a watch and uploading from a phone.
