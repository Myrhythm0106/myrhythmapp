import { describe, expect, it } from 'vitest';
import { coverage, dischargeChallenges, dischargeCoverage, type DischargeChallenge } from './dischargeCoverage';
const row = (group: DischargeChallenge['group'], proof: DischargeChallenge['proof']): DischargeChallenge => ({ ...dischargeChallenges[0], group, proof });
describe('honest discharge coverage', () => {
  it('counts checked and observed life-ready needs but not designed-only features', () => {
    const result = coverage([row('life-ready', 'designed'), row('life-ready', 'checked'), row('life-ready', 'observed')]);
    expect(result.covered).toBe(2);
    expect(result.total).toBe(3);
    expect(result.percent).toBeCloseTo(200 / 3);
  });
  it('retains outside-scope needs in the whole denominator and never counts them as covered', () => {
    const result = dischargeCoverage([row('life-ready', 'checked'), row('outside-scope', 'observed')]);
    expect(result.lifeReady).toEqual({ covered: 1, total: 1, percent: 100 });
    expect(result.wholeInventory).toEqual({ covered: 1, total: 2, percent: 50 });
  });
  it('reports no percentage for an empty inventory rather than inventing success', () => {
    expect(coverage([])).toEqual({ covered: 0, total: 0, percent: null });
  });
  it('keeps real reminder delivery, capture and Circle checks below checked until exercised', () => {
    for (const id of ['capture', 'review', 'plan', 'remind', 'context', 'closure', 'circle']) {
      expect(dischargeChallenges.find(item => item.id === id)?.proof).toBe('designed');
    }
  });
  it('does not claim observed benefit before a pilot', () => {
    expect(dischargeChallenges.some(item => item.proof === 'observed')).toBe(false);
  });
});
