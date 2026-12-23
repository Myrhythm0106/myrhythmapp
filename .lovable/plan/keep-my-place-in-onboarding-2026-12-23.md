# Keep my place in onboarding

## Outcome

Someone can answer the three public discovery questions, refresh on Question 3, or open Privacy from the rhythm preview and return to exactly where they were. Their answers remain intact on this browser until they continue to registration or choose **Start over**.

This change is limited to `/launch/discover` and its Privacy round-trip. It does not change the dashboard, registration, payment, assessments or signed-in onboarding.

## What causes the interruption now

- `LaunchDiscover.tsx` holds the current step and all three answers only in component state. Refreshing or leaving the page resets them.
- `saveDiscovery` runs only after **Keep my rhythm**, so it cannot restore an interrupted question flow.
- The Privacy page's **Back to MyRhythm** link always opens the landing page, even when Privacy was opened from the rhythm preview.
- Privacy currently says discovery answers are saved only when someone chooses to keep their rhythm; that wording must change when answers are saved for resuming.

## Changes

### 1. Save a small, device-local discovery draft

Extend `src/launch/onboarding/discovery.ts` with a versioned draft containing the current step (`0` to `3`) and any answers given so far. Keep it separate from the completed discovery handoff used by registration.

- Restore the draft when `LaunchDiscover` mounts, including the rhythm preview when all three answers are present.
- Save after each answer and whenever Back changes the current question, so a refresh never jumps forward or loses the last choice.
- Validate stored answer IDs and step values. Ignore malformed storage and keep the saved step consistent with the answers actually present.
- Preserve the existing `saveDiscovery` / `readDiscovery` registration contract and existing offer selection.
- Keep the draft only in this browser. Do not send unfinished answers to an account or server.
- If browser storage is unavailable, keep the question flow usable rather than crashing.

### 2. Make Privacy a true round-trip

- Open Privacy from the preview with an explicit, validated return to the current discovery address, including its original offer query.
- On Privacy, show **Back to your rhythm** for that entry and return to the restored preview. Other Privacy visitors keep the existing landing-page destination.
- Do not rely only on browser Back, so the visible return control performs the same reliable round-trip.

### 3. Add a clear Start over

- Place a quiet secondary **Start over** control on all three questions and the rhythm preview, with an accessible touch target.
- Starting over immediately returns to Question 1, clears all three answers, removes both the resumable draft and any completed discovery handoff, and leaves no old answers after another refresh.
- Keep the selected trial or Founding Member offer intact; starting over changes answers, not the offer.
- Keep the control secondary to the main journey and add no confirmation screen for these three lightweight answers.

### 4. Keep the privacy explanation accurate

Update the pre-account section of `PrivacyPolicy.tsx` to explain that the three answers and current question are saved in the browser as they are answered so the person can resume, that **Start over** clears them, and that the completed answers are used during registration only if they continue. Leave the fictional-preview and other privacy commitments unchanged.

## Verification

### Focused tests

Add coverage beside `discovery.test.ts` for:

- restoring Question 3 with the first two answers intact;
- restoring the completed preview with all three answers;
- persisting Back as well as forward progress;
- Start over clearing both draft and completed answers;
- malformed or unavailable storage failing safely;
- the existing completed-discovery registration handoff remaining compatible.

### Browser checks on the public flow

Run at phone and desktop sizes:

1. Answer Questions 1 and 2, refresh on Question 3, confirm it is still Question 3, then finish and confirm the preview uses the saved choices.
2. From the preview, open Privacy, choose **Back to your rhythm**, and confirm the same preview, answers and selected offer return.
3. Choose **Start over** from both a question and the preview, confirm Question 1 appears with empty answers, refresh, and confirm nothing old returns.
4. Repeat with both trial and Founding Member entry links to confirm the offer survives.
5. Open Privacy directly and confirm its ordinary **Back to MyRhythm** behaviour still works.

Run the related onboarding tests, the existing test suite and the platform checks. No signed-in session is needed for these browser checks.
