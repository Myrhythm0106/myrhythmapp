import { describe, it, expect, beforeEach } from 'vitest';
import {
  buildBaseline,
  buildDiscoveryExample,
  focusWindowOf,
  laterTimes,
  DISCOVERY_PATHS,
  DISCOVERY_FOCUS,
  DISCOVERY_SLIPS,
  clearDiscovery,
  emptyDiscoveryDraft,
  readDiscovery,
  readDiscoveryDraft,
  saveDiscovery,
  saveDiscoveryDraft,
  discoveryChoicePage,
} from './discovery';

const store: Record<string, string> = {};
(globalThis as any).localStorage = {
  getItem: (k: string) => store[k] ?? null,
  setItem: (k: string, v: string) => { store[k] = v; },
  removeItem: (k: string) => { delete store[k]; },
  clear: () => { for (const k in store) delete store[k]; },
};

describe('discovery before an account', () => {
  beforeEach(() => localStorage.clear());

  it('reveals at most three distinct paths at once, with all seven still available', () => {
    const batches = [0, 1, 2].map(page => discoveryChoicePage(DISCOVERY_PATHS, page));
    expect(batches.map(b => b.choices.length)).toEqual([3, 3, 1]);
    expect(batches.flatMap(b => b.choices.map(p => p.id))).toEqual(DISCOVERY_PATHS.map(p => p.id));
    expect(new Set(batches.flatMap(b => b.choices.map(p => p.id))).size).toBe(7);
  });

  it('keeps all five energy answers in batches of at most three', () => {
    expect([0, 1].flatMap(page => discoveryChoicePage(DISCOVERY_FOCUS, page).choices)).toEqual(DISCOVERY_FOCUS);
    expect(discoveryChoicePage(DISCOVERY_FOCUS, 0).choices).toHaveLength(3);
    expect(discoveryChoicePage(DISCOVERY_FOCUS, 1).choices).toHaveLength(2);
  });

  it('clamps invalid batch numbers without hiding all the choices', () => {
    expect(discoveryChoicePage(DISCOVERY_PATHS, NaN).page).toBe(0);
    expect(discoveryChoicePage(DISCOVERY_PATHS, -2).page).toBe(0);
    expect(discoveryChoicePage(DISCOVERY_PATHS, 99).page).toBe(2);
  });

  it('answers are kept on the device until the account is made', () => {
    saveDiscovery({ path: 'caregiver', focus: 'morning', slip: 'appointments' });
    expect(readDiscovery()).toEqual({ path: 'caregiver', focus: 'morning', slip: 'appointments' });
  });

  it('restores Question 3 with the first two answers intact', () => {
    saveDiscoveryDraft({ version: 1, step: 2, path: 'brain-injury', focus: 'morning', slip: null });
    expect(readDiscoveryDraft()).toEqual({
      version: 1, step: 2, path: 'brain-injury', focus: 'morning', slip: null,
    });
  });

  it('restores the completed rhythm preview with all three answers', () => {
    saveDiscoveryDraft({ version: 1, step: 3, path: 'student', focus: 'evening', slip: 'half-done' });
    expect(readDiscoveryDraft()).toEqual({
      version: 1, step: 3, path: 'student', focus: 'evening', slip: 'half-done',
    });
  });

  it('keeps a Back step without discarding the answers', () => {
    saveDiscoveryDraft({ version: 1, step: 1, path: 'executive', focus: 'afternoon', slip: 'appointments' });
    expect(readDiscoveryDraft().step).toBe(1);
    expect(readDiscoveryDraft().focus).toBe('afternoon');
    expect(readDiscoveryDraft().slip).toBe('appointments');
  });

  it('Start over clears the draft and the completed registration handoff', () => {
    saveDiscoveryDraft({ version: 1, step: 3, path: 'caregiver', focus: 'morning', slip: 'appointments' });
    saveDiscovery({ path: 'caregiver', focus: 'morning', slip: 'appointments' });
    clearDiscovery();
    expect(readDiscoveryDraft()).toEqual(emptyDiscoveryDraft());
    expect(readDiscovery()).toBeNull();
  });

  it('ignores malformed storage', () => {
    localStorage.setItem('myrhythm_discovery_draft', '{not-json');
    expect(readDiscoveryDraft()).toEqual(emptyDiscoveryDraft());
  });

  it('never restores a screen beyond the valid answers present', () => {
    localStorage.setItem('myrhythm_discovery_draft', JSON.stringify({
      version: 1, step: 3, path: 'adhd', focus: 'not-a-focus', slip: 'half-done',
    }));
    expect(readDiscoveryDraft()).toEqual({
      version: 1, step: 1, path: 'adhd', focus: null, slip: 'half-done',
    });
  });

  it('keeps the flow usable when storage is unavailable', () => {
    const originalSet = localStorage.setItem;
    const originalGet = localStorage.getItem;
    try {
      localStorage.setItem = () => { throw new Error('Storage unavailable'); };
      localStorage.getItem = () => { throw new Error('Storage unavailable'); };
      expect(() => saveDiscoveryDraft({ version: 1, step: 1, path: 'student', focus: null, slip: null })).not.toThrow();
      expect(readDiscoveryDraft()).toEqual(emptyDiscoveryDraft());
    } finally {
      localStorage.setItem = originalSet;
      localStorage.getItem = originalGet;
    }
  });

  it.each(DISCOVERY_PATHS)('keeps the chosen $id path with its example', path => {
    const b = buildBaseline({ path: path.id, focus: 'morning', slip: 'appointments' });
    expect(b.rows.find(row => row.id === 'path')).toMatchObject({ answer: path.label, help: path.example });
    expect(new Set(DISCOVERY_PATHS.map(p => p.example)).size).toBe(7);
  });

  it.each(DISCOVERY_FOCUS)('keeps the chosen $id energy period without adding clock hours', focus => {
    const b = buildBaseline({ path: 'student', focus: focus.id, slip: 'appointments' });
    expect(b.rows.find(row => row.id === 'focus')?.answer).toBe(focus.label);
    expect(b.rows.filter(row => row.id === 'focus')).toHaveLength(1);
  });

  it.each(DISCOVERY_SLIPS)('pairs $id with its corresponding help', slip => {
    const b = buildBaseline({ path: 'executive', focus: 'afternoon', slip: slip.id });
    expect(b.rows.find(row => row.id === 'slip')).toMatchObject({ answer: slip.label, help: slip.help });
    expect(b.rows.map(row => row.id)).toEqual(['path', 'focus', 'slip']);
  });
});

describe('fictional follow-through example', () => {
  it.each([
    ['brain-injury', 'Call the clinic'], ['return-to-work', 'Send the handover note'],
    ['executive', 'Send the meeting follow-up'], ['adhd', 'Send the agreed details'],
    ['everyday', 'Confirm the family plans'], ['student', 'Revise chapter 4'],
    ['caregiver', 'Confirm the care appointment'],
  ] as const)('uses the %s path without changing the chosen answers', (path, step) => {
    const answers = { path, focus: 'morning' as const, slip: 'appointments' as const };
    expect(buildDiscoveryExample(answers)).toMatchObject({ step, quote: `${step} on Friday.` });
    expect(answers).toEqual({ path, focus: 'morning', slip: 'appointments' });
  });
  it.each([['morning', '09:00'], ['afternoon', '13:00'], ['evening', '18:00']] as const)('suggests a %s sample time', (focus, time) => {
    expect(buildDiscoveryExample({ path: 'student', focus, slip: 'appointments' }).time).toBe(time);
  });
  it.each([['what-was-said', 'summary'], ['appointments', 'time'], ['half-done', 'completion']] as const)('emphasises the support for %s', (slip, emphasis) => {
    expect(buildDiscoveryExample({ path: 'executive', focus: 'afternoon', slip }).emphasis).toBe(emphasis);
  });
});

// Each path gives a recognisable reason and source, without changing the answers.
describe('memory-friendly discovery context', () => {
  it.each([
    ['brain-injury', 'the nurse', 'results'], ['return-to-work', 'your manager', 'handover'],
    ['executive', 'your team', 'next steps'], ['adhd', 'your friend', 'details'],
    ['everyday', 'your family', 'weekend'], ['student', 'your tutor', 'chapter 4'],
    ['caregiver', 'the care coordinator', 'appointment'],
  ] as const)('shows the %s agreement context', (path, person, reason) => {
    const result = buildDiscoveryExample({ path, focus: 'afternoon', slip: 'what-was-said' });
    expect(result.spokeWith).toBe(person);
    expect(result.purpose).toContain(reason);
    expect(result.spokenWords).toContain('Friday');
    expect(result.calendarTitle.length).toBeLessThan(result.purpose.length);
    expect(JSON.stringify(result)).not.toMatch(/promis/i);
  });
});

// From the review: the example follows both answers, and an open energy answer never assumes a time.
describe('preview follows the answers', () => {
  const ex = (path: any, slip: any = 'what-was-said', focus: any = 'morning') => buildDiscoveryExample({ path, focus, slip });

  it.each(DISCOVERY_PATHS)('picks up something already started for $id when unfinished things are chosen', path => {
    const result = ex(path.id, 'half-done');
    expect(result.started).toBe(true);
    expect(result.purpose).toMatch(/^Finish .* you started on Tuesday$/);
    expect(ex(path.id, 'appointments').started).toBe(false);
  });
  it('returning to work shows a handover task with its due date', () => {
    expect(ex('return-to-work').detail).toContain('Due by the end of Friday');
  });
  it('a busy working life shows who owns the step, starting with you', () => {
    expect(ex('executive').owners).toEqual(['You', 'A colleague']);
  });
  it('stressed or overwhelmed shows one step now and what can wait', () => {
    expect(ex('everyday').canWait).toHaveLength(2);
  });
  it('supporting someone shows what a supporter sees, what stays private and who is in control', () => {
    const view = ex('caregiver').supporterView!.join(' ');
    expect(view).toContain('choose to share');
    expect(view).toContain('Busy');
    expect(view).toContain('take your access back');
    expect(ex('brain-injury').supporterView).toBeUndefined();
  });
  it('rebuilding after a brain injury says what to have ready', () => {
    expect(ex('brain-injury').ready).toContain('appointment letter');
  });
  it.each(['varies', 'later'] as const)('"%s" assumes no time window and is restored after a refresh', focus => {
    expect(focusWindowOf(focus)).toBeNull();
    expect(ex('student', 'appointments', focus).youPickTime).toBe(true);
    expect(ex('student', 'appointments', 'morning').youPickTime).toBe(false);
    saveDiscoveryDraft({ version: 1, step: 2, path: 'student', focus, slip: null });
    expect(readDiscoveryDraft().focus).toBe(focus);
  });
  it('offers at most three later times, all after the current one', () => {
    expect(laterTimes('09:00')).toEqual(['11:00', '15:00', '18:00']);
    expect(laterTimes('18:00')).toEqual(['20:00']);
  });
});
