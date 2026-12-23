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

/** The personal rhythm shown straight after the three answers. */
export function buildBaseline(d: Discovery) {
  const slipLine: Record<Slip, string> = {
    'what-was-said': 'Record a conversation and get a short summary with the steps that came out of it.',
    appointments: 'Reminders the evening before and again on the day, so appointments are kept.',
    'half-done': 'Open steps come back to you gently until they are done or you let them go.',
  };
  return {
    window: FOCUS_LABEL[d.focus],
    priorities: [
      slipLine[d.slip],
      `Important steps are suggested for ${FOCUS_LABEL[d.focus]}, when you have most energy.`,
      'People you choose can help, only if you switch it on.',
    ],
  };
}
