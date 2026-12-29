import { beforeEach, describe, expect, it } from 'vitest';
import { changePractice, clearDiscoveryPractice, initialPractice, nextPracticeDay, practiceDayLabel, readPractice, undoPractice, writePractice } from './discoveryPractice';
import { clearDiscovery, saveDiscoveryDraft, readDiscoveryDraft } from './discovery';
const store = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
  get length() { return store.size; }, key: (i: number) => [...store.keys()][i] ?? null,
  getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v),
  removeItem: (k: string) => store.delete(k), clear: () => store.clear(),
} });
beforeEach(() => store.clear());
describe('practice continuity', () => {
  it('restores 15:00 rather than the original 10:00', () => {
    writePractice('discover:clinic', changePractice(initialPractice('10:00'), { time: '15:00' }));
    expect(readPractice('discover:clinic', '10:00').task.time).toBe('15:00');
  });
  it('restores Done, owner and sharing across remounts', () => {
    writePractice('discover:clinic', changePractice(initialPractice('10:00'), { done: true, owner: 1, shared: true, stage: 4, scheduled: true }));
    expect(readPractice('discover:clinic', '10:00').task).toMatchObject({ done: true, owner: 1, shared: true, stage: 4, scheduled: true });
  });
  it('restores Undo after refreshing the latest action', () => {
    let state = changePractice(initialPractice('10:00'), { date: '2026-06-06', time: '15:00' });
    state = changePractice(state, { done: true });
    writePractice('discover:clinic', state);
    expect(undoPractice(readPractice('discover:clinic', '10:00')).task).toMatchObject({ date: '2026-06-06', time: '15:00', done: false });
  });
  it('Undo restores the action without closing the current view', () => {
    const state = changePractice(initialPractice('10:00'), { done: true });
    state.task.stage = 3;
    state.task.reminderOpen = true;
    expect(undoPractice(state).task).toMatchObject({ done: false, stage: 3, reminderOpen: true });
  });
  it('keeps another day separate from today', () => {
    expect(practiceDayLabel('2026-06-05')).toBe('Today');
    expect(practiceDayLabel('2026-06-06')).toBe('Tomorrow');
    expect(practiceDayLabel('2026-06-08')).toBe('Monday 8 June');
  });
  it.each([['2026-06-05','2026-06-06'], ['2026-06-30','2026-07-01'], ['2026-12-31','2027-01-01']])('moves %s exactly one day to %s', (date, next) => {
    expect(nextPracticeDay(date)).toBe(next);
  });
  it('Start over clears discovery actions and answers but not landing examples or offer', () => {
    writePractice('discover:clinic', changePractice(initialPractice('10:00'), { done: true }));
    writePractice('landing:Clinic', changePractice(initialPractice('10:00'), { done: true }));
    localStorage.setItem('offer', 'member');
    saveDiscoveryDraft({ version: 1, step: 3, path: 'brain-injury', focus: 'varies', slip: 'appointments' });
    clearDiscovery();
    expect(readPractice('discover:clinic', '10:00').task.done).toBe(false);
    expect(readDiscoveryDraft().step).toBe(0);
    expect(readPractice('landing:Clinic', '10:00').task.done).toBe(true);
    expect(localStorage.getItem('offer')).toBe('member');
  });
  it('isolates examples and preserves the shared latest task', () => {
    const state = changePractice(initialPractice('10:00'), { time: '15:00', done: true });
    writePractice('discover:clinic', state);
    expect(readPractice('discover:clinic', '10:00')).toEqual(state);
    expect(readPractice('discover:student', '10:00').task).toMatchObject({ done: false, time: '10:00' });
  });
  it('rejects invalid dates and corrupted undo', () => {
    localStorage.setItem('myrhythm_practice_discover:clinic', JSON.stringify({ ...initialPractice('10:00'), task: { ...initialPractice('10:00').task, date: '2026-02-30' } }));
    expect(readPractice('discover:clinic', '10:00')).toEqual(initialPractice('10:00'));
    localStorage.setItem('myrhythm_practice_discover:clinic', '{bad');
    expect(readPractice('discover:clinic', '10:00')).toEqual(initialPractice('10:00'));
  });
  it('reports failed saving and remains usable when storage is unavailable', () => {
    const set = localStorage.setItem;
    localStorage.setItem = () => { throw new Error('blocked'); };
    try { expect(writePractice('discover:clinic', initialPractice('10:00'))).toBe(false); }
    finally { localStorage.setItem = set; }
  });
});
