import { describe, it, expect } from 'vitest';
import { dailyPace, dueCheckIn, emptyDailySupport, energyForDay, isGentleDay, pacePriorities, readDailySupport, snoozeCheckIn, supportKey, withDailyPace, withEnergyCheckIn, writeDailySupport } from './dailySupport';

const day = (n: number) => new Date(2026, 5, 3 + n, 12);
describe('ongoing daily support', () => {
  it.each([30, 60, 90] as const)('offers the %i-day check-in on its date, not the previous day', milestone => {
    const state = { ...emptyDailySupport(), startedOn: '2026-06-03', skipped: [30, 60, 90].filter(d => d < milestone) as (30 | 60 | 90)[] };
    expect(dueCheckIn(state, day(milestone - 1))).toBeNull();
    expect(dueCheckIn(state, day(milestone))).toBe(milestone);
  });
  it('does not enrol someone without their choice', () => {
    expect(dueCheckIn(emptyDailySupport(), day(100))).toBeNull();
  });
  it('gentler day expires the next local day and can be undone', () => {
    const state = { ...emptyDailySupport(), gentleDate: '2026-06-03' };
    expect(isGentleDay(state, day(0))).toBe(true);
    expect(isGentleDay(state, day(1))).toBe(false);
    expect(isGentleDay({ ...state, gentleDate: null }, day(0))).toBe(false);
  });
  it('postpones the current check-in for seven days without losing it', () => {
    const state = snoozeCheckIn({ ...emptyDailySupport(), startedOn: '2026-06-03' }, day(30));
    expect(dueCheckIn(state, day(36))).toBeNull();
    expect(dueCheckIn(state, day(37))).toBe(30);
  });
  it('advances after a saved response and stops after all three', () => {
    const state = { ...emptyDailySupport(), startedOn: '2026-06-03', reflections: [{ day: 30 as const, savedAt: day(30).toISOString(), remembering: 'easier' as const, followingThrough: 'same' as const }] };
    expect(dueCheckIn(state, day(60))).toBe(60);
    expect(dueCheckIn({ ...state, skipped: [60, 90] }, day(120))).toBeNull();
  });
  it('persists only under the selected user and preserves responses', () => {
    const values = new Map<string, string>();
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
    const state = { ...emptyDailySupport(), gentleDate: '2026-06-03', startedOn: '2026-06-03' };
    expect(writeDailySupport('a', state, storage)).toBe(true);
    expect(readDailySupport('a', storage)).toEqual(state);
    expect(readDailySupport('b', storage)).toEqual(emptyDailySupport());
    expect(supportKey('a')).not.toBe(supportKey('b'));
  });
});

describe('Home daily pace', () => {
  it('defaults to Full and resets each choice on the next local day', () => {
    expect(dailyPace(emptyDailySupport(), day(0))).toBe('full');
    for (const pace of ['full', 'lighter', 'one'] as const) {
      const state = withDailyPace(emptyDailySupport(), pace, day(0));
      expect(dailyPace(state, day(0))).toBe(pace);
      expect(dailyPace(state, day(1))).toBe('full');
    }
  });
  it.each([['full', 3], ['lighter', 2], ['one', 1]] as const)('%s limits visible priorities to %i without changing the originals', (pace, count) => {
    const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
    expect(pacePriorities(items, pace)).toEqual(items.slice(0, count));
    expect(items).toHaveLength(3);
  });
  it('switches and undoes a choice without losing check-ins', () => {
    const original = { ...emptyDailySupport(), startedOn: '2026-06-03', skipped: [30 as const] };
    const lighter = withDailyPace(original, 'lighter', day(0));
    const one = withDailyPace(lighter, 'one', day(0));
    const restored = withDailyPace(one, dailyPace(lighter, day(0)), day(0));
    expect(restored).toEqual(lighter);
    expect(restored.startedOn).toBe(original.startedOn);
    expect(restored.skipped).toEqual([30]);
  });
  it('keeps an existing gentler choice and allows returning to Full', () => {
    const legacy = { ...emptyDailySupport(), gentleDate: '2026-06-03' };
    expect(dailyPace(legacy, day(0))).toBe('one');
    expect(dailyPace(withDailyPace(legacy, 'full', day(0)), day(0))).toBe('full');
  });
  it('saves each pace for only the chosen person and ignores invalid saved choices', () => {
    const values = new Map<string, string>();
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
    for (const pace of ['full', 'lighter', 'one'] as const) {
      expect(writeDailySupport('a', withDailyPace(emptyDailySupport(), pace, day(0)), storage)).toBe(true);
      expect(dailyPace(readDailySupport('a', storage), day(0))).toBe(pace);
      expect(dailyPace(readDailySupport('b', storage), day(0))).toBe('full');
    }
    values.set(supportKey('a'), JSON.stringify({ pace: 'invalid', paceDate: '2026-06-03' }));
    expect(dailyPace(readDailySupport('a', storage), day(0))).toBe('full');
  });
  it('reports failed storage instead of claiming the choice was saved', () => {
    expect(writeDailySupport('a', withDailyPace(emptyDailySupport(), 'one', day(0)), { setItem: () => { throw new Error('Storage unavailable'); } })).toBe(false);
  });
});

describe('Home energy check-in', () => {
  it('is optional and starts empty', () => {
    expect(energyForDay(emptyDailySupport(), day(0))).toBeNull();
  });
  it('keeps a choice only for the current local day', () => {
    const state = withEnergyCheckIn(emptyDailySupport(), 'steady', day(0));
    expect(energyForDay(state, day(0))).toBe('steady');
    expect(energyForDay(state, day(1))).toBeNull();
  });
  it('can replace or undo a choice without changing daily pace or reflections', () => {
    const original = withDailyPace({ ...emptyDailySupport(), startedOn: '2026-06-03' }, 'lighter', day(0));
    const checked = withEnergyCheckIn(original, 'low', day(0));
    const changed = withEnergyCheckIn(checked, 'good', day(0));
    expect(energyForDay(changed, day(0))).toBe('good');
    expect(dailyPace(changed, day(0))).toBe('lighter');
    expect(changed.startedOn).toBe('2026-06-03');
    expect(original).toEqual({ ...checked, energy: undefined });
  });
  it('saves per person and ignores an invalid saved energy value', () => {
    const values = new Map<string, string>();
    const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value); } };
    const state = withEnergyCheckIn(emptyDailySupport(), 'good', day(0));
    expect(writeDailySupport('a', state, storage)).toBe(true);
    expect(readDailySupport('a', storage)).toEqual(state);
    expect(energyForDay(readDailySupport('b', storage), day(0))).toBeNull();
    values.set(supportKey('a'), JSON.stringify({ energy: { date: '2026-06-03', value: 'invalid', savedAt: day(0).toISOString() } }));
    expect(readDailySupport('a', storage)).toEqual(emptyDailySupport());
  });
});