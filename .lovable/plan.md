# Memory Bridge: Granola-style features worth offering

## Aim
Borrow the features that help a person keep, find and use what was discussed. Do not copy Granola's whole product or position MyRhythm as a brain-training or treatment app.

The outcome is: less to hold in your head, a clear next step, and follow through to done. These are design aims, not proven clinical benefits.

## Evidence and current position
Headway recommends external memory aids to reduce reliance on memory, and manageable steps and checklists to support planning. W3C recommends findable information, short summaries, clear wording and optional detail. Neither source endorses MyRhythm or proves its effectiveness.

Current Memory Bridge code includes recording with pause/resume, optional personal notes saved with the recording, a summary-first review, and three review formats. The formats change headings rather than regenerate the write-up. Personal notes are separate from transcript evidence and agreed actions. Library search currently covers titles and reference codes, with date filters, over loaded records. Full-text search and conversation questions are listed as later upgrades.

Granola documents enhanced notes combining rough notes and conversation capture, regenerating summaries with templates, and questions across meetings. Use these as experience benchmarks, not a parity claim.

## Recommended priorities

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
- First verify the existing save, reopen, extraction and permission paths before changing the write-up.
- Reuse the current recording, review and scheduling structure. Preserve source records and accepted commitments.
- Persist new saved write-ups in the connected project service, not browser storage. Decide the smallest schema change after inspecting the existing saved-summary fields and live access policies in Build mode.
- For complete-history search, inspect retained transcript relationships, permissions and indexes first. Search must be scoped to records the signed-in person may access; do not widen Support Circle access.
- Any AI processing runs server-side with authenticated caller checks and the supported Lovable AI Gateway SDK. Consult its current guide before implementation.
- Generate or regenerate write-ups only when needed, save the result, and avoid repeated processing every time a conversation opens.
- Literal search is the lower-complexity starting point. AI questions and semantic search add runtime cost and verification effort; no cost estimate is claimed until usage and model choices are known.

## Verification and release gates
1. Test source distinctions, missing/removed transcripts, reformatting without changing commitments, search permissions and relevant retained results.
2. Check real controls at phone widths, with readable labels, 56px primary targets, no sideways scrolling, optional details and recovery from errors.
3. Complete a signed-in iPhone recording → save → reopen → review → diary → reminder → Done/Undo journey. Confirm real reminder delivery rather than treating a saved reminder as delivery proof.
4. Check sharing and removal of access with two consenting accounts before claiming Support Circle continuity works end to end.
5. Observe intended users, with consent, locating an instruction, finding its source and preparing for another appointment. Record task success, assistance required and their reported experience. Do not infer clinical benefit from automated tests.

Build priorities 1 and 2 first. Add priority 3 after the underlying saved write-up and retrieval paths pass their checks. Keep conversation questions as a later decision rather than expanding the first release.

## Sources
- Granola enhanced notes: https://www.granola.ai/ai-note-taker
- Granola preparation and meeting experience: https://www.granola.ai/
- Granola templates: https://docs.granola.ai/help-center/taking-notes/customise-notes-with-templates
- Headway memory aids: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-manage-memory-problems-after-brain-injury/
- Headway planning: https://www.headway.org.uk/about-brain-injury/tips-and-advice/9-ways-to-help-with-planning-problems-after-brain-injury/
- W3C findability: https://www.w3.org/WAI/WCAG2/supplemental/objectives/o2-find/
- W3C clear content: https://www.w3.org/WAI/WCAG2/supplemental/objectives/o3-clear-content/
