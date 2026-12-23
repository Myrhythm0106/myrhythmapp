import type { PathId } from './assessmentPaths';
import type { FocusWindow } from './welcomeSettings';

/** The three quick questions asked before an account exists. Device-local until sign-up. */
export type Slip = 'what-was-said' | 'appointments' | 'half-done';
export interface Discovery { path: PathId; focus: FocusWindow; slip: Slip }

export type DiscoveryStep = 0 | 1 | 2 | 3;
export interface DiscoveryDraft {
  version: 1;
  step: DiscoveryStep;
  path: PathId | null;
  focus: FocusWindow | null;
  slip: Slip | null;
}

const KEY = 'myrhythm_discovery';
const DRAFT_KEY = 'myrhythm_discovery_draft';
const PATHS: PathId[] = ['brain-injury', 'return-to-work', 'executive', 'adhd', 'everyday', 'student', 'caregiver'];
const FOCUSES: FocusWindow[] = ['morning', 'afternoon', 'evening'];
const SLIPS: Slip[] = ['what-was-said', 'appointments', 'half-done'];

export const FOCUS_LABEL: Record<FocusWindow, string> = {
  morning: '09:00 to 12:00', afternoon: '13:00 to 16:00', evening: '16:00 to 19:00',
};

export function emptyDiscoveryDraft(): DiscoveryDraft {
  return { version: 1, step: 0, path: null, focus: null, slip: null };
}

/** Restores only valid answers, and never a screen beyond the answers available. */
export function readDiscoveryDraft(): DiscoveryDraft {
  try {
    const value = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (!value || value.version !== 1) return emptyDiscoveryDraft();

    const path: PathId | null = typeof value.path === 'string' && PATHS.includes(value.path as PathId)
      ? value.path as PathId
      : null;
    const focus: FocusWindow | null = typeof value.focus === 'string' && FOCUSES.includes(value.focus as FocusWindow)
      ? value.focus as FocusWindow
      : null;
    const slip: Slip | null = typeof value.slip === 'string' && SLIPS.includes(value.slip as Slip)
      ? value.slip as Slip
      : null;
    let step: DiscoveryStep = value.step === 1 || value.step === 2 || value.step === 3 ? value.step : 0;

    if (!path) step = 0;
    else if (!focus) step = Math.min(step, 1) as DiscoveryStep;
    else if (!slip) step = Math.min(step, 2) as DiscoveryStep;

    return { version: 1, step, path, focus, slip };
  } catch {
    return emptyDiscoveryDraft();
  }
}

export function saveDiscoveryDraft(draft: DiscoveryDraft) {
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); } catch { /* storage unavailable */ }
}

/** Start over removes both the interrupted journey and any completed registration handoff. */
export function clearDiscovery() {
  try { localStorage.removeItem(DRAFT_KEY); } catch { /* storage unavailable */ }
  try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
}

export function saveDiscovery(d: Discovery) {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* noop */ }
}
export function readDiscovery(): Discovery | null {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    return d && d.path && d.focus && d.slip ? d : null;
  } catch { return null; }
}

export const DISCOVERY_PATHS: { id: PathId; label: string; example: string }[] = [
  { id: 'brain-injury', label: 'Rebuilding after a brain injury', example: 'For example, keep the next step from an appointment ready to review.' },
  { id: 'return-to-work', label: 'Returning to work', example: 'For example, keep track of the next step agreed in a return-to-work meeting.' },
  { id: 'executive', label: 'A busy working life', example: 'For example, turn a meeting commitment into a step you can plan.' },
  { id: 'adhd', label: 'ADHD or a busy mind', example: 'For example, keep a conversation’s next step in one place to return to.' },
  { id: 'everyday', label: 'Stressed or overwhelmed', example: 'For example, keep a family commitment ready for when you choose to act.' },
  { id: 'student', label: "I'm studying or learning", example: 'For example, keep the next step from a tutorial or study session.' },
  { id: 'caregiver', label: 'Supporting someone', example: 'For example, keep track of what you agree to do at a care appointment.' },
];
export const DISCOVERY_FOCUS: { id: FocusWindow; label: string }[] = [
  { id: 'morning', label: 'Morning' },
  { id: 'afternoon', label: 'Afternoon' },
  { id: 'evening', label: 'Evening' },
];
export const DISCOVERY_SLIPS: { id: Slip; label: string; help: string }[] = [
  { id: 'what-was-said', label: 'What was said in conversations', help: 'A recording can give you a short summary and steps to review, so you can return to what was said.' },
  { id: 'appointments', label: 'Appointments and times', help: 'You can keep appointments in your diary and choose when to be reminded.' },
  { id: 'half-done', label: 'Things I started but did not finish', help: 'You can return to unfinished steps and choose to complete them, move them or let them go.' },
];

/** Each row keeps the chosen answer beside the support it informs. */
export function buildBaseline(d: Discovery) {
  const path = DISCOVERY_PATHS.find(p => p.id === d.path)!;
  const focus = DISCOVERY_FOCUS.find(f => f.id === d.focus)!;
  const slip = DISCOVERY_SLIPS.find(s => s.id === d.slip)!;
  return {
    rows: [
      { id: 'path', label: 'What matters to you', answer: path.label, help: path.example },
      { id: 'focus', label: 'When you have most energy', answer: focus.label, help: 'This helps MyRhythm suggest times for important steps. You choose the time that works for you.' },
      { id: 'slip', label: 'What you want help remembering', answer: slip.label, help: slip.help },
    ],
  };
}

/** Fictional demonstration only: never used to create diary items or reminders. */
export function buildDiscoveryExample(d: Discovery) {
  const steps: Record<PathId, string> = {
    'brain-injury': 'Call the clinic',
    'return-to-work': 'Confirm the return-to-work check-in',
    executive: 'Send the meeting follow-up',
    adhd: 'Send the agreed details',
    everyday: 'Confirm the family plans',
    student: 'Send the tutorial follow-up',
    caregiver: 'Confirm the care appointment',
  };
  const emphasis: Record<Slip, 'summary' | 'time' | 'completion'> = {
    'what-was-said': 'summary', appointments: 'time', 'half-done': 'completion',
  };
  const reasons: Record<Slip, string> = {
    'what-was-said': 'You chose remembering conversations, so the agreement and next step stay together here.',
    appointments: 'You chose appointments and times, so this example brings the time and reminder into view.',
    'half-done': 'You chose unfinished things, so this example shows a step you can return to and mark done.',
  };
  const context: Record<PathId, { purpose: string; spokeWith: string; spokenWords: string; calendarTitle: string }> = {
    'brain-injury': { purpose: 'Call the clinic about your results', spokeWith: 'the nurse', spokenWords: "I'll call about my results on Friday.", calendarTitle: 'Call clinic' },
    'return-to-work': { purpose: 'Confirm your first week back with your manager', spokeWith: 'your manager', spokenWords: "I'll confirm my first week back on Friday.", calendarTitle: 'Work check-in' },
    executive: { purpose: 'Send your colleague the next steps from the meeting', spokeWith: 'your colleague', spokenWords: "I'll send the next steps on Friday.", calendarTitle: 'Meeting follow-up' },
    adhd: { purpose: 'Send your friend the details you agreed to share', spokeWith: 'your friend', spokenWords: "I'll send you the details on Friday.", calendarTitle: 'Send details' },
    everyday: { purpose: 'Confirm the family plans for the weekend', spokeWith: 'your family', spokenWords: "I'll confirm our weekend plans on Friday.", calendarTitle: 'Family plans' },
    student: { purpose: 'Send your tutor the questions for your next tutorial', spokeWith: 'your tutor', spokenWords: "I'll send my tutorial questions on Friday.", calendarTitle: 'Tutorial follow-up' },
    caregiver: { purpose: 'Confirm the care appointment with the care coordinator', spokeWith: 'the care coordinator', spokenWords: "I'll confirm the appointment on Friday.", calendarTitle: 'Care appointment' },
  };
  return {
    ...context[d.path],
    step: steps[d.path],
    quote: `${steps[d.path]} on Friday.`,
    time: { morning: '09:00', afternoon: '13:00', evening: '18:00' }[d.focus],
    emphasis: emphasis[d.slip],
    reason: reasons[d.slip],
  };
}
