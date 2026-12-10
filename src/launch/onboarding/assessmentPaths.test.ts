import { describe, expect, it } from 'vitest';
import { PATH_FOCUS, pathFocus } from './assessmentPaths';

describe('separate starting paths', () => {
  it('keeps seven separate paths, each with its own quick and full focus', () => {
    const ids = Object.keys(PATH_FOCUS);
    expect(ids).toEqual(['brain-injury', 'return-to-work', 'executive', 'adhd', 'everyday', 'student', 'caregiver']);
    const quicks = new Set(ids.map((id) => pathFocus(id).quick));
    expect(quicks.size).toBe(7);
    expect(new Set(ids.map((id) => pathFocus(id).full)).size).toBe(7);
  });

  it('returning to work and executive are never grouped', () => {
    expect(pathFocus('return-to-work').quick).not.toBe(pathFocus('executive').quick);
  });

  it('ADHD and stress are never grouped', () => {
    expect(pathFocus('adhd').quick).not.toBe(pathFocus('everyday').quick);
  });

  it('an unknown or skipped path gets the neutral focus', () => {
    expect(pathFocus(null)).toEqual(pathFocus('unknown'));
  });

  it('gives students a dedicated assessment focus rather than the neutral fallback', () => {
    expect(pathFocus('student')).not.toEqual(pathFocus(null));
    expect(pathFocus('student')).not.toEqual(pathFocus('executive'));
  });
});
