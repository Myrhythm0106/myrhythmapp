import { describe, it, expect, beforeEach } from 'vitest';
import {
  buildBaseline,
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

  it('the rhythm uses the chosen best time', () => {
    const b = buildBaseline({ path: 'executive', focus: 'afternoon', slip: 'what-was-said' });
    expect(b.window).toBe('13:00 to 16:00');
    expect(b.priorities).toHaveLength(3);
  });
});
