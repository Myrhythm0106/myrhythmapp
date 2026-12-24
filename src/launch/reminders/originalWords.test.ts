import { describe, expect, it } from 'vitest';
import { uniqueQuoteMatch } from '@/lib/memoryBridge/quoteMatch';
describe('original words are never inferred', () => {
  it('finds a unique original passage', () => {
    const text = "You said: I'll call about my results on Friday. Then we discussed next week.";
    const quote = "I'll call about my results on Friday.";
    const match = uniqueQuoteMatch(text, quote);
    expect(match).not.toBeNull();
    expect(text.slice(match!.start, match!.end)).toBe(quote);
  });
  it('does not claim an ambiguous repeated passage as the source', () => {
    const quote = "I'll call about my results on Friday.";
    expect(uniqueQuoteMatch(`${quote} Later: ${quote}`, quote)).toBeNull();
  });
  it('does not substitute a paraphrase for original words', () => {
    expect(uniqueQuoteMatch("Please call the clinic on Friday.", 'Call the clinic about your results')).toBeNull();
  });
  it('does not show original words when they are missing', () => {
    expect(uniqueQuoteMatch('', "I'll call about my results on Friday.")).toBeNull();
  });
});
