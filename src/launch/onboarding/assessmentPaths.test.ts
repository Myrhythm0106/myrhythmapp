import { describe, expect, it } from 'vitest';
import { PATH_FOCUS, pathFocus } from './assessmentPaths';

describe('six starting paths', () => {
  it('keeps six separate paths, each with its own quick and full focus', () => {
    const ids = Object.keys(PATH_FOCUS);
    expect(ids).toEqual(['brain-injury', 'return-to-work', 'executive', 'adhd', 'everyday', 'caregiver']);
    const quicks = new Set(ids.map((id) => pathFocus(id).quick));
    expect(quicks.size).toBe(6);
  });

  it('returning to work and executive are never grouped', () => {
    expect(pathFocus('return-to-work').quick).not.toBe(pathFocus('executive').quick);
  });

  it('ADHD and stress are never grouped', () => {
    expect(pathFocus('adhd').quick).not.toBe(pathFocus('everyday').quick);
  });

  it('an unknown or skipped path gets the neutral focus', () => {
    expect(pathFocus(null)).toEqual(pathFocus('student'));
  });
});
