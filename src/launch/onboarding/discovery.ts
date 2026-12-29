import { clearDiscoveryPractice } from './discoveryPractice';
import type { PathId } from './assessmentPaths';
import type { FocusWindow } from './welcomeSettings';

/** The three quick questions asked before an account exists. Device-local until sign-up. */
export type Slip = 'what-was-said' | 'appointments' | 'half-done';
/** Energy answers before an account. 'varies' and 'later' never assume a time window. */
export type DiscoveryFocus = FocusWindow | 'varies' | 'later';
export interface Discovery { path: PathId; focus: DiscoveryFocus; slip: Slip }

/** The saved focus window an energy answer stands for, or null when the person keeps the choice open. */
export function focusWindowOf(focus: DiscoveryFocus): FocusWindow | null {
  return focus === 'varies' || focus === 'later' ? null : focus;
}

export type DiscoveryStep = 0 | 1 | 2 | 3;
export interface DiscoveryDraft {
  version: 1;
  step: DiscoveryStep;
  path: PathId | null;
  focus: DiscoveryFocus | null;
  slip: Slip | null;
}

const KEY = 'myrhythm_discovery';
const DRAFT_KEY = 'myrhythm_discovery_draft';
const PATHS: PathId[] = ['brain-injury', 'return-to-work', 'executive', 'adhd', 'everyday', 'student', 'caregiver'];
const FOCUSES: DiscoveryFocus[] = ['morning', 'afternoon', 'evening', 'varies', 'later'];
const SLIPS: Slip[] = ['what-was-said', 'appointments', 'half-done'];

/** Smaller presentation batches, without merging or removing any answers. */
export function discoveryChoicePage<T>(choices: readonly T[], requestedPage: number) {
  const total = Math.max(1, Math.ceil(choices.length / 3));
  const page = Number.isFinite(requestedPage) ? Math.min(total - 1, Math.max(0, Math.floor(requestedPage))) : 0;
  return { choices: choices.slice(page * 3, page * 3 + 3), page, total };
}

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
    const focus: DiscoveryFocus | null = typeof value.focus === 'string' && FOCUSES.includes(value.focus as DiscoveryFocus)
      ? value.focus as DiscoveryFocus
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
  clearDiscoveryPractice();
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
export const DISCOVERY_FOCUS: { id: DiscoveryFocus; label: string; help: string }[] = [
  { id: 'morning', label: 'Morning', help: 'This helps MyRhythm suggest times for important steps. You choose the time that works for you.' },
  { id: 'afternoon', label: 'Afternoon', help: 'This helps MyRhythm suggest times for important steps. You choose the time that works for you.' },
  { id: 'evening', label: 'Evening', help: 'This helps MyRhythm suggest times for important steps. You choose the time that works for you.' },
  { id: 'varies', label: 'It varies', help: 'MyRhythm does not assume a best time. You pick the time for each step, day by day.' },
  { id: 'later', label: 'Choose later', help: 'You can tell MyRhythm later, or not at all. Until then, you pick the time for each step.' },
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
      { id: 'focus', label: 'When you have most energy', answer: focus.label, help: focus.help },
      { id: 'slip', label: 'What you want help remembering', answer: slip.label, help: slip.help },
    ],
  };
}

interface ExampleContext {
  step: string;
  purpose: string;
  /** The same step when the person chose "things I started": something already begun, picked up again. */
  resume: string;
  spokeWith: string;
  spokenWords: string;
  calendarTitle: string;
  /** A short extra fact shown under the step, such as a due date. */
  detail?: string;
  /** What to have to hand, shown behind the "What was agreed?" tap. */
  ready?: string;
  /** Who could own the step, first one selected. */
  owners?: [string, string];
  /** Other made-up items that do not need attention now. */
  canWait?: string[];
  /** What someone supporting another person can and cannot see. */
  supporterView?: string[];
}

const EXAMPLES: Record<PathId, ExampleContext> = {
  'brain-injury': {
    step: 'Call the clinic', purpose: 'Call the clinic about your results', resume: 'Finish the clinic form you started on Tuesday',
    spokeWith: 'the nurse', spokenWords: "I'll call about my results on Friday.", calendarTitle: 'Call clinic',
    ready: 'Good to have ready: your appointment letter and a pen.',
  },
  'return-to-work': {
    step: 'Send the handover note', purpose: 'Send the handover note to your manager', resume: 'Finish the handover note you started on Tuesday',
    spokeWith: 'your manager', spokenWords: "I'll send the handover note by Friday.", calendarTitle: 'Handover note',
    detail: 'Agreed at your handover meeting. Due by the end of Friday.',
  },
  executive: {
    step: 'Send the meeting follow-up', purpose: 'Send the next steps from the meeting', resume: 'Finish the meeting follow-up you started on Tuesday',
    spokeWith: 'your team', spokenWords: "I'll send the next steps on Friday.", calendarTitle: 'Meeting follow-up',
    owners: ['You', 'A colleague'],
  },
  adhd: {
    step: 'Send the agreed details', purpose: 'Send your friend the details you agreed to share', resume: 'Finish the message you started on Tuesday',
    spokeWith: 'your friend', spokenWords: "I'll send you the details on Friday.", calendarTitle: 'Send details',
  },
  everyday: {
    step: 'Confirm the family plans', purpose: 'Confirm the family plans for the weekend', resume: 'Finish the weekend plans you started on Tuesday',
    spokeWith: 'your family', spokenWords: "I'll confirm our weekend plans on Friday.", calendarTitle: 'Family plans',
    canWait: ['Reply about the school form', 'Book the car service'],
  },
  student: {
    step: 'Revise chapter 4', purpose: 'Revise chapter 4 before your next tutorial', resume: 'Finish the chapter 4 notes you started on Tuesday',
    spokeWith: 'your tutor', spokenWords: "Please revise chapter 4 before Friday's tutorial.", calendarTitle: 'Revision',
  },
  caregiver: {
    step: 'Confirm the care appointment', purpose: 'Confirm the care appointment with the care coordinator', resume: 'Finish the care form you started on Tuesday',
    spokeWith: 'the care coordinator', spokenWords: "I'll confirm the appointment on Friday.", calendarTitle: 'Care appointment',
    supporterView: [
      'You see only the diary items they choose to share with you.',
      'Anything they keep private shows to you as Busy, with no detail.',
      'They can take your access back at any time.',
    ],
  },
};

/** Fictional demonstration only: never used to create diary items or reminders. */
export function buildDiscoveryExample(d: Discovery) {
  const emphasis: Record<Slip, 'summary' | 'time' | 'completion'> = {
    'what-was-said': 'summary', appointments: 'time', 'half-done': 'completion',
  };
  const reasons: Record<Slip, string> = {
    'what-was-said': 'You chose remembering conversations, so the agreement and next step stay together here.',
    appointments: 'You chose appointments and times, so this example brings the time and reminder into view.',
    'half-done': 'You chose unfinished things, so this example shows a step you can return to and mark done.',
  };
  const { resume, ...context } = EXAMPLES[d.path];
  const started = d.slip === 'half-done';
  const window = focusWindowOf(d.focus);
  return {
    ...context,
    purpose: started ? resume : context.purpose,
    /** True when the step is one already begun, so the reminder picks it up rather than adding a new one. */
    started,
    quote: `${context.step} on Friday.`,
    time: window ? { morning: '09:00', afternoon: '13:00', evening: '18:00' }[window] : '10:00',
    /** True when no best time was given: the sample time is only a placeholder the person changes. */
    youPickTime: !window,
    emphasis: emphasis[d.slip],
    reason: reasons[d.slip],
  };
}

/** Up to three made-up later times on the same sample day. */
export function laterTimes(time: string): string[] {
  return ['11:00', '15:00', '18:00', '20:00'].filter(t => t > time).slice(0, 3);
}
