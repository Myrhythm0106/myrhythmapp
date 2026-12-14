import { describe, it, expect, beforeEach } from 'vitest';
import { buildBaseline, saveDiscovery, readDiscovery } from './discovery';

const store: Record<string, string> = {};
(globalThis as any).localStorage = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => { store[k] = v; }, clear: () => { for (const k in store) delete store[k]; } };

describe('discovery before an account', () => {
  beforeEach(() => localStorage.clear());
  it('answers are kept on the device until the account is made', () => {
    saveDiscovery({ path: 'caregiver', focus: 'morning', slip: 'appointments' });
    expect(readDiscovery()).toEqual({ path: 'caregiver', focus: 'morning', slip: 'appointments' });
  });
  it('the rhythm uses the chosen best time', () => {
    const b = buildBaseline({ path: 'executive', focus: 'afternoon', slip: 'what-was-said' });
    expect(b.window).toBe('13:00 to 16:00');
    expect(b.priorities).toHaveLength(3);
  });
});
