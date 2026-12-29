import { describe, it, expect } from 'vitest';
import { conversationFormat, readReviewMetadata, reviewMetadata } from './conversationFormat';

describe('conversation review formats', () => {
  it('keeps an appointment format', () => expect(conversationFormat('appointment')).toBe('appointment'));
  it('keeps a work meeting format', () => expect(conversationFormat('work')).toBe('work'));
  it('uses everyday for older or invalid values', () => {
    for (const value of [undefined, null, 'unknown', {}, 'everyday']) expect(conversationFormat(value)).toBe('everyday');
  });
  it('keeps personal notes separate from transcript and extraction context', () => {
    expect(reviewMetadata('appointment', '  Ask about transport.  ')).toEqual({
      review_format: 'appointment', rough_notes: 'Ask about transport.',
    });
  });
  it('reads saved notes and their format together', () => {
    expect(readReviewMetadata(reviewMetadata('work', 'Check the date.'))).toEqual({ format: 'work', notes: 'Check the date.' });
  });
  it('does not render malformed or missing saved notes', () => {
    for (const value of [null, 'old', {}, { rough_notes: { private: true }, review_format: 'invalid' }]) {
      expect(readReviewMetadata(value)).toEqual({ format: 'everyday', notes: '' });
    }
  });
});