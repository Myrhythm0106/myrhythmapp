# Memory Bridge: Granola-style features worth offering

## Aim
Borrow the features that help a person keep, find and use what was discussed. Do not copy Granola's whole product or position MyRhythm as a brain-training or treatment app.

The outcome is: less to hold in your head, a clear next step, and follow through to done. These are design aims, not proven clinical benefits.

## Evidence and current position
Headway recommends external memory aids to reduce reliance on memory, and manageable steps and checklists to support planning. W3C recommends findable information, short summaries, clear wording and optional detail. Neither source endorses MyRhythm or proves its effectiveness.

Current Memory Bridge code includes recording with pause/resume, optional personal notes saved with the recording, a summary-first review, and three review formats. The formats change headings rather than regenerate the write-up. Personal notes are separate from transcript evidence and agreed actions. Library search currently covers titles and reference codes, with date filters, over loaded records. Full-text search and conversation questions are listed as later upgrades.

Granola documents enhanced notes combining rough notes and conversation capture, regenerating summaries with templates, and questions across meetings. Use these as experience benchmarks, not a parity claim.

## Recommended priorities

### 0. Refer back while the conversation continues
First establish feasibility on a real iPhone, then make this the first user-facing addition.

Seeing notes during the discussion is a core requirement, not a later enhancement. Personal typed notes alone do not meet it.

Chosen in-session view: both. Short notes of the key points come first, with the full live words available on tap.

Success standard: during a meeting, the person can see what was just said and respond straight away, without waiting for the recording to end or for notes to be processed.

- One “Catch me up” control, always within thumb reach while recording. A tap shows the key points up to that moment within a few seconds; recording never stops or pauses for it.
- The catch-up covers everything said since the last one, with “the last few minutes” first, because that is what the person is about to respond to.
- If the short notes are not ready in time, show the live words for the last few minutes straight away rather than a waiting screen.
- State how recent it is, for example “Up to 30 seconds ago”, so the person knows what it does and does not include.
- Measure on a real iPhone how long a tap takes to show useful text. Do not describe it as immediate until that time is recorded.
- Open on “Key points so far”: a short list, newest at the bottom, written in plain words and readable at a glance during a conversation.
- Between taps, add points quietly at sensible intervals (roughly each minute or at a natural pause). Never rewrite or reorder points already shown, so the person does not lose their place.
- Each point opens the words it came from. A point with no clear source is not shown.
- Label the list as provisional: “Notes so far. Checked again when you stop.” Points are never called agreed, and never become actions, diary entries or reminders without the existing review.
- “Show full words” opens the live words beneath or beside the notes; closing it returns to the notes. The choice is remembered on the device.
- If the notes fall behind or fail, say “Notes paused. Recording continues.” and keep the live words and the recording going.
- Short notes need an extra processing step on top of live words. Include that step, its cost and its source checks in the feasibility and cost gate below.

The current recorder captures microphone audio while showing recording status and optional personal notes. It does not display a live transcript. Add both views within the same recording workspace, not another recording flow.

- Let the person read earlier words while recording continues, without stopping or restarting capture.
- Keep the full words closed unless requested. No requirement to watch a moving transcript throughout an appointment.
- Separate words still being recognised from completed text segments. Explain that live text may contain errors and the saved transcript may differ after checking.
- Let the person scroll back without being pulled to the newest words. Provide “Back to live” when they want to return.
- Keep recording status and Pause/Stop accessible on a phone. Do not read every changing word aloud to screen readers.
- Offer a simple mark for a passage to return to, without labelling it as agreed or creating an action.
- If live text disconnects, preserve the original recording where capture remains active, keep earlier text visible, and clearly distinguish “Recording continues” from “Live words unavailable”. Never claim recording continues if the microphone has stopped.
- After Stop, reconcile the live text with the saved transcript and preserve valid passage references. Do not retain a separate contradictory transcript as the authoritative source.
- Honour transcript-only, actions-only and save-only output choices. Live text must not silently become a permanently retained transcript when the person chose otherwise.

Practical value: someone can check what was just said while the conversation is still happening, rather than holding it in memory until the appointment ends.

Privacy and cost gate: live transcription sends audio for processing before the recording ends, unlike a save-first workflow. Explain this before enabling it and preserve consent for recording other people. Before implementation, verify the selected service's published handling of audio, workspace availability and mobile behaviour. Do not enable new live transmission silently. Establish expected additional transcription cost before enabling this for everyone.

### 1. One clear conversation write-up
Highest priority: improve the value of the saved conversation without adding another screen to learn.

- Keep a short summary visible, followed by the next steps already available for review.
- Offer Appointment, Work meeting and Everyday views with genuinely relevant structure, not just different heading labels.
- Keep details folded: what was discussed, advice to keep, and questions still open.
- Keep personal notes alongside the write-up, clearly labelled. Do not silently merge them into what another person said or agreed.
- If notes help organise the write-up, preserve source distinctions and the original transcript. A personal note cannot create an agreed action without explicit confirmation.
- Reformatting must not alter accepted actions, owners, diary entries or reminders.
- Make the selected view and saved write-up available when reopening the conversation.

Practical value: the person need not reconstruct the whole conversation or read a long transcript to understand what matters.

### 2. Find the detail without remembering the title
Next priority: useful retrieval before a broad chat feature.

- Extend search to retained transcripts and saved summaries, as well as titles and reference codes.
- Show a short matching excerpt, conversation date and a link to the relevant saved conversation or passage.
- Make it clear when the search covers only part of the history. Do not present a search of loaded rows as complete-history search.
- Start with literal search. Add semantic retrieval only if observation shows that ordinary search fails when someone remembers the idea but not the words.
- Preserve existing optional original-word disclosures and retention safeguards.

Practical value: someone can find a detail such as transport arrangements or an agreed deadline without recalling which meeting contained it.

### 3. A short briefing before the next conversation
Adapt Granola's preparation experience to continuity in everyday life.

- Offer an optional “Before my appointment” or “Before my meeting” view from an existing diary item.
- Initially use a conversation the person explicitly links or selects. Do not infer that similarly named people or meetings are the same.
- Show up to three useful points: what was discussed last time, what remains open, and questions to take back.
- Each point links to its source; missing evidence is stated plainly.
- No new mandatory questionnaire and no automatic sharing.
- Keep notes, names and quotes inside signed-in views, not default email or lock-screen alerts.

Practical value: less preparation from memory and less need to repeat the whole story.

### Later: ask one conversation a question
Useful, but less urgent than reliable retrieval and a good write-up.

- Start with one selected conversation and a few optional question shortcuts, such as “What was I asked to do?”
- Answers use retained evidence and link back to it. Say when the information was not captured or is unclear.
- Keep personal notes distinguishable from transcript evidence.
- Do not give medical advice, infer agreement, or turn an answer into a scheduled task automatically.
- Expand to questions across multiple conversations only after permissions, source quality and usefulness are verified.

## Keep MyRhythm's differentiator
Do not replace the existing review, assessment-informed time suggestions, optional diary scheduling, Done/Undo or Support Circle controls with a separate notes workflow. The write-up should lead naturally into the existing follow through to done journey.

Direct Apple Watch capture, desktop system-audio capture, team workspaces, CRM integrations and custom template builders are not part of this plan. They add effort without first proving the memory-support value of the core phone journey.

## Technical details and effort
- For live words, inspect the supported transcription SDK contract and available workspace models first. Streaming a result from a completed file is not proof of live microphone-input support. Build a feasibility check that exercises concurrent recording and incremental transcription on iPhone before committing to a transport or promising real-time delivery.
- Reuse the existing microphone capture where supported; do not launch two competing recorders. Keep recoverable audio capture independent of live-text failures. Verify foreground, lock-screen, app-switch, incoming-call, pause/resume and network-loss behaviour. Do not promise background recording or simultaneous phone-call capture until tested.
- If the supported service cannot accept incremental microphone audio, report that specific gap and present alternatives for approval. Do not silently substitute batch-after-save transcription or a new external service.
- First verify the existing save, reopen, extraction and permission paths before changing the write-up.
- Reuse the current recording, review and scheduling structure. Preserve source records and accepted commitments.
- Persist new saved write-ups in the connected project service, not browser storage. Decide the smallest schema change after inspecting the existing saved-summary fields and live access policies in Build mode.
- For complete-history search, inspect retained transcript relationships, permissions and indexes first. Search must be scoped to records the signed-in person may access; do not widen Support Circle access.
- Any AI processing runs server-side with authenticated caller checks and the supported Lovable AI Gateway SDK. Consult its current guide before implementation.
- Generate or regenerate write-ups only when needed, save the result, and avoid repeated processing every time a conversation opens.
- Literal search is the lower-complexity starting point. AI questions and semantic search add runtime cost and verification effort; no cost estimate is claimed until usage and model choices are known.

## Verification and release gates
0. Live reference: confirm words arrive before Stop, older text remains readable while new words arrive, marks resolve to the saved transcript, Pause/Continue stay aligned, and network loss does not silently stop or misrepresent recording. Check consent, output-mode retention and live-versus-final text handling. Run actual iPhone interruption tests, not just desktop microphone simulation.
1. Test source distinctions, missing/removed transcripts, reformatting without changing commitments, search permissions and relevant retained results.
2. Check real controls at phone widths, with readable labels, 56px primary targets, no sideways scrolling, optional details and recovery from errors.
3. Complete a signed-in iPhone recording → save → reopen → review → diary → reminder → Done/Undo journey. Confirm real reminder delivery rather than treating a saved reminder as delivery proof.
4. Check sharing and removal of access with two consenting accounts before claiming Support Circle continuity works end to end.
5. Observe intended users, with consent, locating an instruction, finding its source and preparing for another appointment. Record task success, assistance required and their reported experience. Do not infer clinical benefit from automated tests.

Start with the live-reference feasibility and privacy/cost gates. If they pass, build priority 0, then priorities 1 and 2. Add priority 3 after the underlying saved write-up and retrieval paths pass their checks. Keep conversation questions as a later decision rather than expanding the first release. If live reference is blocked, continue only the independent approved work and state the blocker plainly.

## Sources
- Granola enhanced notes: https://www.granola.ai/ai-note-taker
- Granola preparation and meeting experience: https://www.granola.ai/
- Granola templates: https://docs.granola.ai/help-center/taking-notes/customise-notes-with-templates
- Headway memory aids: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-manage-memory-problems-after-brain-injury/
- Headway planning: https://www.headway.org.uk/about-brain-injury/tips-and-advice/9-ways-to-help-with-planning-problems-after-brain-injury/
- W3C findability: https://www.w3.org/WAI/WCAG2/supplemental/objectives/o2-find/
- W3C clear content: https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/
