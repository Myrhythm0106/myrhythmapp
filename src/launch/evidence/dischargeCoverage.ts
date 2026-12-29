/** Internal evidence inventory, not an outcome claim or exhaustive clinical needs list. */
export type ProofLevel = 'designed' | 'checked' | 'observed';
export type ChallengeGroup = 'life-ready' | 'outside-scope';
export interface DischargeChallenge {
  id: string;
  challenge: string;
  group: ChallengeGroup;
  source: string;
  feature: string;
  proof: ProofLevel;
  evidence: string;
  nextCheck: string;
}
const headway = 'https://www.headway.org.uk/about-brain-injury/';
export const dischargeSources = {
  discharge: `${headway}treatment-and-rehabilitation/discharge-from-hospital/`,
  care: `${headway}treatment-and-rehabilitation/ongoing-care/`,
  memory: `${headway}tips-and-advice/how-to-cope-with-memory-problems-after-brain-injury/`,
  strategies: `${headway}tips-and-advice/how-to-manage-memory-problems-after-brain-injury/`,
  fatigue: `${headway}living-with-brain-injury/fatigue/`,
  coga: 'https://www.w3.org/WAI/WCAG2/supplemental/objectives/o4-minimize-mistakes/',
} as const;
export const dischargeChallenges: readonly DischargeChallenge[] = [
  { id: 'capture', challenge: 'Keep a record of what was discussed or requested', group: 'life-ready', source: dischargeSources.memory, feature: 'Recording, transcript and saved conversation', proof: 'designed', evidence: 'Real iPhone capture and saved-record return remain open in roadmap.md.', nextCheck: 'Record a consenting representative conversation on iPhone, reopen it, and compare with the original.' },
  { id: 'review', challenge: 'Turn information into accurate, chosen next steps', group: 'life-ready', source: dischargeSources.discharge, feature: 'Summary, Agreed / Guidance / Suggestions review and acceptance', proof: 'designed', evidence: 'Automated grouping rules are not a representative accuracy review.', nextCheck: 'Compare ten consenting conversations with their summaries, owners, dates and accepted steps. Do not infer medical instructions.' },
  { id: 'plan', challenge: 'Place chosen steps in a manageable diary', group: 'life-ready', source: dischargeSources.strategies, feature: 'Optional scheduling and assessment-based slot suggestions', proof: 'designed', evidence: 'suggestSlots.test.ts checks slot logic; signed-in diary handoff remains open.', nextCheck: 'Accept a step, save a slot, refresh, correct its time and check the conversation link and Undo.' },
  { id: 'remind', challenge: 'Remember to act at the chosen time', group: 'life-ready', source: dischargeSources.strategies, feature: 'Diary and staged reminders', proof: 'designed', evidence: 'Reminder rules have tests; email arrival and real iPhone loop remain open.', nextCheck: 'Verify sending domain, receive a real reminder, open its linked step and check Done and Undo.' },
  { id: 'pace', challenge: 'Choose a lighter visible day when energy changes', group: 'life-ready', source: dischargeSources.fatigue, feature: 'Full / Lighter / Just one thing and optional Energy check-in', proof: 'checked', evidence: 'roadmap.md records isolated real Home controls at phone/desktop sizes; dailySupport.test.ts covers reversible choices. This is a presentation check, not fatigue benefit.', nextCheck: 'Observe recently discharged participants using the full signed-in Home and keeping existing commitments intact.' },
  { id: 'resume', challenge: 'Return after interruption without losing practice choices', group: 'life-ready', source: dischargeSources.coga, feature: 'Resumable discovery and practice reminder with Undo', proof: 'checked', evidence: 'roadmap.md records refresh, Privacy, Done, Undo and reset at 320, 390 and 1280 wide; discoveryPractice.test.ts covers saved state. Practice only.', nextCheck: 'Repeat interruption checks for real recordings, review drafts and diary changes. Do not extend the practice finding to these paths.' },
  { id: 'context', challenge: 'Find the source of a real step without relying on recall', group: 'life-ready', source: dischargeSources.memory, feature: 'Linked conversation and optional original wording', proof: 'designed', evidence: 'Practice source line is checked; real retained-transcript provenance still needs a signed-in review.', nextCheck: 'Verify correct linked source, unique quote match and respectful behaviour when transcript is unavailable.' },
  { id: 'closure', challenge: 'Know what is done and what still needs a decision', group: 'life-ready', source: dischargeSources.strategies, feature: 'Done, Later, Undo and Still open', proof: 'designed', evidence: 'Practice and isolated Home checks do not prove closure of real linked steps and notifications.', nextCheck: 'Complete and reopen from Home, Diary and conversation; check reminders and notices agree.' },
  { id: 'circle', challenge: 'Involve trusted people without giving up control', group: 'life-ready', source: dischargeSources.memory, feature: 'Optional Support Circle permissions and sharing', proof: 'designed', evidence: 'Two-account access and withdrawal check remains open in roadmap.md.', nextCheck: 'Use two consenting accounts to verify selected sharing, private items, withdrawal and access refusal.' },
  { id: 'clinical', challenge: 'Receive assessment and appropriate rehabilitation', group: 'outside-scope', source: dischargeSources.care, feature: 'Not supplied by MyRhythm', proof: 'designed', evidence: 'Requires professional services.', nextCheck: 'Retain as outside scope; recording appointments does not supply rehabilitation.' },
  { id: 'medication', challenge: 'Make safe medication decisions and reconcile instructions', group: 'outside-scope', source: dischargeSources.discharge, feature: 'Not supplied by MyRhythm', proof: 'designed', evidence: 'Requires professional advice.', nextCheck: 'Never count reminders as medication advice or safety assurance.' },
  { id: 'safety', challenge: 'Assess home safety, equipment and risks', group: 'outside-scope', source: dischargeSources.discharge, feature: 'Not supplied by MyRhythm', proof: 'designed', evidence: 'Requires individual assessment.', nextCheck: 'Keep outside scope even if an appointment is recorded.' },
  { id: 'care', challenge: 'Receive personal care and necessary community support', group: 'outside-scope', source: dischargeSources.care, feature: 'Not supplied by MyRhythm', proof: 'designed', evidence: 'Sharing a task does not provide care services.', nextCheck: 'Keep outside scope.' },
  { id: 'urgent', challenge: 'Receive urgent clinical assessment when needed', group: 'outside-scope', source: dischargeSources.discharge, feature: 'Not supplied by MyRhythm', proof: 'designed', evidence: 'No emergency assessment or monitoring.', nextCheck: 'Follow existing clinical and emergency instructions, not the app.' },
];
export interface CoverageResult { covered: number; total: number; percent: number | null }
export function coverage(rows: readonly DischargeChallenge[], group?: ChallengeGroup): CoverageResult {
  const included = group ? rows.filter(row => row.group === group) : rows;
  const covered = included.filter(row => row.group === 'life-ready' && (row.proof === 'checked' || row.proof === 'observed')).length;
  return { covered, total: included.length, percent: included.length ? covered / included.length * 100 : null };
}
export function dischargeCoverage(rows: readonly DischargeChallenge[] = dischargeChallenges) {
  return { lifeReady: coverage(rows, 'life-ready'), wholeInventory: coverage(rows) };
}
