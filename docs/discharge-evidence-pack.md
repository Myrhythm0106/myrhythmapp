# MyRhythm: post-discharge evidence pack

**Founder-prepared candidate inventory. Not yet independently agreed. Not a proof of daily benefit.**

## Verdict today

MyRhythm is designed to connect capture, summary, chosen next steps, diary, reminders and optional Support Circle. That combination is relevant to the Clinical-Ready vs Life-Ready gap. This pack does not substantiate 58%, 88% or 100% coverage of people's needs or benefit.

The approved plan's edited goal says **88–100%**, while its three proposed minimum thresholds still say **58%**. Preserve both as targets, not results. Agree final thresholds before a pilot; do not silently replace them or decide them after seeing data.

## Clinical-ready versus life-ready

Clinical readiness and everyday follow-through are different questions. The **Discharge Cliff** describes concern about a difficult transition, not a claim that every person loses all support. Headway says carefully managed discharge should preserve needed care. The **Clinical-Ready vs Life-Ready Gap** frames the practical work of carrying instructions into daily life. The **Ideal-Brain Assumption** is MyRhythm's design hypothesis about tools relying too heavily on memory, attention and steady energy, not a finding about every competing tool.

Headway discharge guidance lists physical, cognitive, emotional and behavioural needs, home safety, rehabilitation, medication and support. Ongoing care may include rehabilitation, residential care or community services. MyRhythm complements, never supplies or replaces, that care. Sources: [Discharge](https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/discharge-from-hospital/), [Ongoing care](https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/ongoing-care/).

Headway describes external memory aids and warns that using them can itself demand memory. Its practical strategies support reducing reliance on recall, not a claim that this app improves memory capacity. Sources: [Coping](https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-cope-with-memory-problems-after-brain-injury/), [Strategies](https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-manage-memory-problems-after-brain-injury/).

Headway describes fluctuating fatigue and its effect on everyday activities and other difficulties. W3C recommends clear labels, correction, Undo and avoiding data loss. These support design choices, not certification or endorsement. Sources: [Fatigue](https://www.headway.org.uk/about-brain-injury/living-with-brain-injury/fatigue/), [W3C](https://www.w3.org/WAI/WCAG2/supplemental/objectives/o4-minimize-mistakes/). Sources consulted 29 December 2026.

## Three measures, kept separate

| Measure | Question | What is missing |
|---|---|---|
| Challenge coverage | Which candidate needs have a relevant feature exercised in a checked task? | Independent agreement of inventory and scores; real journey checks |
| People who benefit | What share of pilot starters report easier remembering or follow-through and finish a verified loop? | Consenting real-use pilot and results |
| Better follow-through | What share of due accepted steps are completed on time, and how does that compare with baseline? | Comparable counts and paired analysis |

No combined average of these three is valid. A completion rate is not improvement; feature coverage is not the proportion of people helped.

## Provisional calculation

Computed from src/launch/evidence/dischargeCoverage.ts, not entered as a desired figure:

- **Life-ready scoped task coverage: 2/9 = 22.2%.**
- **Whole candidate-inventory coverage: 2/14 = 14.3%.**
- **Observed daily benefit: none recorded in this inventory.** People-benefit and follow-through outcome percentages are **not yet measurable**.

These percentages describe this small, unweighted, founder-selected inventory only, not all challenges after brain injury. The two checked rows are limited to Home presentation and public practice recovery, not full real-use coverage. They are a task-check indicator, not proof of improved energy or real saved-record reliability. This means even the provisional percentages are weaker than a broad claim of needs met.

The inventory is not exhaustive: communication, mobility, emotional wellbeing, relationships, employment, finances and other individual needs require reviewer consideration. Do not exclude them merely because the app cannot support them. Revise the denominator before independent sign-off. Do not split supported features into many rows or merge unsupported needs to improve the number. Each row has equal weight for transparency, not because every need has equal severity.

## Scoring rule

- **designed:** relevant functionality exists or the need is outside scope; no real-use benefit established.
- **checked:** a specifically described task has been exercised; scope limits must accompany the score.
- **observed:** a reviewed real-use pilot reports a defined benefit for this need, with method and limitations recorded.
- Outside-scope rows never count as covered, even if accidentally given checked/observed status.
- Unknown evidence never becomes checked. Empty inventories return no percentage.

Only checked/observed in-scope rows count towards the task-coverage target. Independent agreement is an additional gate; none is recorded yet. An observed score cannot be added without a referenced outcome record. The small calculation tests protect counting rules, not the truth of judgments.

## Candidate feature-to-need map

| ID | Candidate need | Scope | Level | Relevant feature |
|---|---|---|---|---|
| capture | Keep a record of what was discussed or requested | life-ready | designed | Recording, transcript and saved conversation |
| review | Turn information into accurate, chosen next steps | life-ready | designed | Summary, Agreed / Guidance / Suggestions review and acceptance |
| plan | Place chosen steps in a manageable diary | life-ready | designed | Optional scheduling and assessment-based slot suggestions |
| remind | Remember to act at the chosen time | life-ready | designed | Diary and staged reminders |
| pace | Choose a lighter visible day when energy changes | life-ready | checked | Full / Lighter / Just one thing and optional Energy check-in |
| resume | Return after interruption without losing practice choices | life-ready | checked | Resumable discovery and practice reminder with Undo |
| context | Find the source of a real step without relying on recall | life-ready | designed | Linked conversation and optional original wording |
| closure | Know what is done and what still needs a decision | life-ready | designed | Done, Later, Undo and Still open |
| circle | Involve trusted people without giving up control | life-ready | designed | Optional Support Circle permissions and sharing |
| clinical | Receive assessment and appropriate rehabilitation | outside-scope | designed | Not supplied by MyRhythm |
| medication | Make safe medication decisions and reconcile instructions | outside-scope | designed | Not supplied by MyRhythm |
| safety | Assess home safety, equipment and risks | outside-scope | designed | Not supplied by MyRhythm |
| care | Receive personal care and necessary community support | outside-scope | designed | Not supplied by MyRhythm |
| urgent | Receive urgent clinical assessment when needed | outside-scope | designed | Not supplied by MyRhythm |

## Evidence and next verification, row by row

### capture: Keep a record of what was discussed or requested

Source: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-cope-with-memory-problems-after-brain-injury/

Current evidence: Real iPhone capture and saved-record return remain open in roadmap.md.

Next check: Record a consenting representative conversation on iPhone, reopen it, and compare with the original.

### review: Turn information into accurate, chosen next steps

Source: https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/discharge-from-hospital/

Current evidence: Automated grouping rules are not a representative accuracy review.

Next check: Compare ten consenting conversations with their summaries, owners, dates and accepted steps. Do not infer medical instructions.

### plan: Place chosen steps in a manageable diary

Source: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-manage-memory-problems-after-brain-injury/

Current evidence: suggestSlots.test.ts checks slot logic; signed-in diary handoff remains open.

Next check: Accept a step, save a slot, refresh, correct its time and check the conversation link and Undo.

### remind: Remember to act at the chosen time

Source: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-manage-memory-problems-after-brain-injury/

Current evidence: Reminder rules have tests; email arrival and real iPhone loop remain open.

Next check: Verify sending domain, receive a real reminder, open its linked step and check Done and Undo.

### pace: Choose a lighter visible day when energy changes

Source: https://www.headway.org.uk/about-brain-injury/living-with-brain-injury/fatigue/

Current evidence: roadmap.md records isolated real Home controls at phone/desktop sizes; dailySupport.test.ts covers reversible choices. This is a presentation check, not fatigue benefit.

Next check: Observe recently discharged participants using the full signed-in Home and keeping existing commitments intact.

### resume: Return after interruption without losing practice choices

Source: https://www.w3.org/WAI/WCAG2/supplemental/objectives/o4-minimize-mistakes/

Current evidence: roadmap.md records refresh, Privacy, Done, Undo and reset at 320, 390 and 1280 wide; discoveryPractice.test.ts covers saved state. Practice only.

Next check: Repeat interruption checks for real recordings, review drafts and diary changes. Do not extend the practice finding to these paths.

### context: Find the source of a real step without relying on recall

Source: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-cope-with-memory-problems-after-brain-injury/

Current evidence: Practice source line is checked; real retained-transcript provenance still needs a signed-in review.

Next check: Verify correct linked source, unique quote match and respectful behaviour when transcript is unavailable.

### closure: Know what is done and what still needs a decision

Source: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-manage-memory-problems-after-brain-injury/

Current evidence: Practice and isolated Home checks do not prove closure of real linked steps and notifications.

Next check: Complete and reopen from Home, Diary and conversation; check reminders and notices agree.

### circle: Involve trusted people without giving up control

Source: https://www.headway.org.uk/about-brain-injury/tips-and-advice/how-to-cope-with-memory-problems-after-brain-injury/

Current evidence: Two-account access and withdrawal check remains open in roadmap.md.

Next check: Use two consenting accounts to verify selected sharing, private items, withdrawal and access refusal.

### clinical: Receive assessment and appropriate rehabilitation

Source: https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/ongoing-care/

Current evidence: Requires professional services.

Next check: Retain as outside scope; recording appointments does not supply rehabilitation.

### medication: Make safe medication decisions and reconcile instructions

Source: https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/discharge-from-hospital/

Current evidence: Requires professional advice.

Next check: Never count reminders as medication advice or safety assurance.

### safety: Assess home safety, equipment and risks

Source: https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/discharge-from-hospital/

Current evidence: Requires individual assessment.

Next check: Keep outside scope even if an appointment is recorded.

### care: Receive personal care and necessary community support

Source: https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/ongoing-care/

Current evidence: Sharing a task does not provide care services.

Next check: Keep outside scope.

### urgent: Receive urgent clinical assessment when needed

Source: https://www.headway.org.uk/about-brain-injury/treatment-and-rehabilitation/discharge-from-hospital/

Current evidence: No emergency assessment or monitoring.

Next check: Follow existing clinical and emergency instructions, not the app.


## One-page independent review sheet

Print this section separately. Allow breaks and help chosen by the reviewer. Explain that the app, not the person, is being assessed.

Review role: survivor / caregiver / rehabilitation professional. Use anonymous role labels here, no clinical details.

1. Are these the right early post-discharge needs? Mark each row Keep / Change / Missing.
2. Does its proposed feature actually support the need, or only a small part of it?
3. Is the proof level fair given the check described? Lower it if the test does not match the claim.
4. What is the most important omission? Do not record personal medical or conversation details.
5. Is the pilot likely to feel manageable, optional and safe alongside usual support?

| ID | Keep / Change | Fair level? | Missing need / brief correction |
|---|---|---|---|
| capture | | | |
| review | | | |
| plan | | | |
| remind | | | |
| pace | | | |
| resume | | | |
| context | | | |
| closure | | | |
| circle | | | |
| clinical | | | |
| medication | | | |
| safety | | | |
| care | | | |
| urgent | | | |

Target review panel: at least 3 survivors, 2 caregivers and 1 rehabilitation professional. Do not describe this as Headway endorsement. Record disagreements and resulting inventory changes; do not average away a serious concern. No reviews have been completed in this pack.

## What can be said at each stage

**Today:** “MyRhythm is designed to help people carry conversations and chosen next steps into everyday life after discharge, with optional support from people they trust.”

**After independent inventory agreement and real task checks:** “In our reviewed list of N everyday needs, X passed the specified task checks.” Name the inventory, checks and limitations; do not say X% of all post-discharge problems are solved.

**After a suitably reviewed pilot and privacy-safe reporting:** “In this pilot, X of N starters reported the defined benefit and completed a verified loop.” Report assistance, missingness, withdrawals, uncertainty and harder experiences. A pilot indicates feasibility and promise, not causal improvement.

**Stronger effectiveness claim:** requires an appropriately designed comparison study, independent expertise and enough participants. No guaranteed 100% benefit or population claim follows from this inventory.

## Practical readiness and open gates

Existing roadmap evidence supports only scoped task checks. This turn's calculation tests do not exercise the signed-in app. The email sending domain and actual receipt, signed-in iPhone recording-to-reminder loop, representative summary accuracy and two-account Circle checks remain unverified here. They must be exercised and dated before changing their levels or inviting a vulnerable pilot group. Keep usual reminders for important commitments.

The companion discharge-pilot-pack.md defines baseline, counting, consent and results. The research charter requires at least 20 contributors per published cell. The suggested 10–15-person first pilot is internal feasibility only; no public percentage output from that small cohort. No participant content belongs in this repository.

MyRhythm does not diagnose, treat or fix conditions. No claims of neurological recovery, medication safety, reduced readmission or replacement of care are authorised by this pack.

<span style="font-size:3pt;color:#aaa;font-style:italic">Confidential – Not for Distribution | © 2026 Annabel Aaron. All rights reserved.</span>
