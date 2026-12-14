import type { PathId } from './assessmentPaths';
import type { FocusWindow } from './welcomeSettings';

/** The three quick questions asked before an account exists. Device-local until sign-up. */
export type Slip = 'what-was-said' | 'appointments' | 'half-done';
export interface Discovery { path: PathId; focus: FocusWindow; slip: Slip }

const KEY = 'myrhythm_discovery';

export const FOCUS_LABEL: Record<FocusWindow, string> = {
  morning: '09:00 to 12:00', afternoon: '13:00 to 16:00', evening: '16:00 to 19:00',
};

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
