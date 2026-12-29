import { describe, expect, it } from 'vitest';
import { applyTurn, emptyLiveWords, freshnessLabel, recentSegments, segmentsAfter, toPcm16, validPoints } from './liveWords';

const turn = (order: number, transcript: string, end: boolean) => ({ type: 'Turn', turn_order: order, transcript, end_of_turn: end });

describe('live words while recording continues', () => {
  it('keeps unfinished words provisional until the turn ends', () => {
    let s = applyTurn(emptyLiveWords(), turn(0, 'please bring', false), 5);
    expect(s.segments).toHaveLength(0);
    expect(s.interim).toBe('please bring');
    s = applyTurn(s, turn(0, 'Please bring the form on Friday.', true), 8);
    expect(s.segments).toEqual([{ id: 1, turn: 0, text: 'Please bring the form on Friday.', atSeconds: 8 }]);
    expect(s.interim).toBe('');
  });

  it('replaces a turn with its tidied version without moving or duplicating it', () => {
    let s = applyTurn(emptyLiveWords(), turn(0, 'bring the form friday', true), 8);
    s = applyTurn(s, turn(1, 'Thank you.', true), 12);
    s = applyTurn(s, turn(0, 'Bring the form on Friday.', true), 13);
    expect(s.segments.map(x => x.text)).toEqual(['Bring the form on Friday.', 'Thank you.']);
    expect(s.segments[0].atSeconds).toBe(8);
  });

  it('keeps earlier words when a new connection restarts turn numbers', () => {
    let s = applyTurn(emptyLiveWords(), turn(0, 'First.', true), 8, 0);
    s = applyTurn(s, turn(0, 'Second.', true), 400, 1);
    expect(s.segments.map(x => x.text)).toEqual(['First.', 'Second.']);
  });

  it('ignores messages that are not words', () => {
    const s = emptyLiveWords();
    expect(applyTurn(s, { type: 'Begin' }, 0)).toBe(s);
    expect(applyTurn(s, null, 0)).toBe(s);
  });

  it('finds the words since the last catch-up and from the last few minutes', () => {
    const segments = [1, 2, 3].map(id => ({ id, turn: id, text: `t${id}`, atSeconds: id * 100 }));
    expect(segmentsAfter(segments, 1).map(s => s.id)).toEqual([2, 3]);
    expect(recentSegments(segments, 320, 180).map(s => s.id)).toEqual([2, 3]);
  });
});

describe('key points', () => {
  it('drops any point with no source in the words heard', () => {
    const points = validPoints([
      { text: 'Form needed on Friday', source_ids: [2] },
      { text: 'Invented point', source_ids: [99] },
      { text: 'No source', source_ids: [] },
      { text: '  ', source_ids: [1] },
    ], [1, 2], 60, 7);
    expect(points).toEqual([{ id: 7, text: 'Form needed on Friday', sourceIds: [2], atSeconds: 60 }]);
  });

  it('shows at most five points and survives a malformed reply', () => {
    const many = Array.from({ length: 9 }, (_, i) => ({ text: `p${i}`, source_ids: [1] }));
    expect(validPoints(many, [1], 0, 1)).toHaveLength(5);
    expect(validPoints('oops', [1], 0, 1)).toEqual([]);
  });
});

describe('how recent', () => {
  it('states the gap plainly', () => {
    expect(freshnessLabel(10, null)).toBe('No words yet');
    expect(freshnessLabel(65, 60)).toBe('Up to a few seconds ago');
    expect(freshnessLabel(92, 60)).toBe('Up to 30 seconds ago');
    expect(freshnessLabel(190, 60)).toBe('Up to 2 minutes ago');
  });
});

describe('audio format', () => {
  it('converts 48 kHz samples to 16 kHz 16-bit', () => {
    const out = toPcm16(new Float32Array([1, 1, 1, -1, -1, -1, 0, 0, 0]), 48000);
    expect(Array.from(out)).toEqual([32767, -32768, 0]);
    expect(toPcm16(new Float32Array(0), 48000)).toHaveLength(0);
  });
});
