import { describe, expect, it } from 'vitest';
import { verifiedQuote } from '../../../supabase/functions/extract-acts-incremental/sourceQuote';

const transcript = 'Nurse: Please ring the surgery on Friday morning to book your blood test. You said that\u2019s fine.';

describe('original words for a step', () => {
  it('keeps words that appear in the transcript exactly', () => {
    expect(verifiedQuote('Please ring the surgery on Friday morning to book your blood test.', transcript))
      .toBe('Please ring the surgery on Friday morning to book your blood test.');
  });
  it('ignores case, punctuation and surrounding quote marks', () => {
    expect(verifiedQuote('"please ring the surgery on friday morning"', transcript)).toBe('please ring the surgery on friday morning');
    expect(verifiedQuote("You said that's fine", transcript)).toBe("You said that's fine");
  });
  it('leaves it empty when the words were reworded or never said', () => {
    expect(verifiedQuote('Call the surgery on Friday to book a blood test', transcript)).toBeNull();
    expect(verifiedQuote('ring the surge', transcript)).toBeNull();
  });
  it('leaves it empty for very short, missing or overlong text, or a removed transcript', () => {
    expect(verifiedQuote('the surgery', transcript)).toBeNull();
    expect(verifiedQuote(undefined, transcript)).toBeNull();
    expect(verifiedQuote('Please ring the surgery on Friday morning', null)).toBeNull();
    expect(verifiedQuote('x '.repeat(300), 'x '.repeat(400))).toBeNull();
  });
});
