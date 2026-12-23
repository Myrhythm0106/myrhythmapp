import { describe, it, expect, beforeEach } from 'vitest';
import {
  buildBaseline,
  buildDiscoveryExample,
  DISCOVERY_PATHS,
  DISCOVERY_FOCUS,
  DISCOVERY_SLIPS,
  clearDiscovery,
  emptyDiscoveryDraft,
  readDiscovery,
  readDiscoveryDraft,
  saveDiscovery,
  saveDiscoveryDraft,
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
    ['brain-injury', 'Call the clinic'], ['return-to-work', 'Confirm the return-to-work check-in'],
    ['executive', 'Send the meeting follow-up'], ['adhd', 'Send the agreed details'],
    ['everyday', 'Confirm the family plans'], ['student', 'Send the tutorial follow-up'],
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
    ['brain-injury', 'the nurse', 'results'], ['return-to-work', 'your manager', 'first week'],
    ['executive', 'your colleague', 'next steps'], ['adhd', 'your friend', 'details'],
    ['everyday', 'your family', 'weekend'], ['student', 'your tutor', 'questions'],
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
