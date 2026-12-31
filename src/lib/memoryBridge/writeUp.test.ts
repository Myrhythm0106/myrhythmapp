import { describe, expect, it } from 'vitest';
import { ownSteps, prepareBrief, readSummaryCard, writeUpText, type StepRow } from './writeUp';

const step = (over: Partial<StepRow>): StepRow => ({ id: Math.random().toString(), action_text: 'Book the scan', status: 'not_started', category: 'action', confidence_score: 0.9, ...over });

describe('one write-up per conversation', () => {
  it('labels lines that came from my own notes', () => {
    const card = readSummaryCard({ summary: 'We talked about the scan.', notes_included: true, key_points: [
      { text: 'The scan is on Friday', source: 'said', quote: 'the scan is on friday' },
      { text: 'Ask about parking', source: 'my_notes', quote: '' },
    ] });
    expect(card?.keyPoints[1]).toEqual({ text: 'Ask about parking', source: 'my_notes', quote: null });
    const text = writeUpText({ title: 'Nurse call', card, actions: [], notes: 'Ask about parking' });
    expect(text).toContain('- Ask about parking (from my notes)');
    expect(text).not.toContain('(from my notes)\n- The scan');
    expect(text).not.toContain('\nMy notes\n');
  });

  it('leaves full words out unless I choose to include them', () => {
    const card = readSummaryCard({ summary: 'Short summary.' });
    expect(writeUpText({ title: 'Call', card, actions: [] })).not.toContain('Full words');
    expect(writeUpText({ title: 'Call', card, actions: [], fullWords: 'hello there' })).toContain('Full words\nhello there');
  });

  it('never lists an unpicked suggestion or a set-aside step as agreed', () => {
    const actions = [
      step({ action_text: 'Clear step' }),
      step({ action_text: 'Maybe step', confidence_score: 0.4 }),
      step({ action_text: 'Picked suggestion', confidence_score: 0.4, status: 'scheduled' }),
      step({ action_text: 'Declined', status: 'rejected' }),
      step({ action_text: 'Watch for dizziness', category: 'watch_out' }),
    ];
    expect(ownSteps(actions).map(a => a.action_text)).toEqual(['Clear step', 'Picked suggestion']);
    const text = writeUpText({ title: 'Call', card: null, actions });
    expect(text).not.toContain('Maybe step');
    expect(text).toContain('Good to know\n- Watch for dizziness');
  });

  it('reads nothing from an empty or malformed saved card', () => {
    expect(readSummaryCard(null)).toBeNull();
    expect(readSummaryCard({ summary: '  ' })).toBeNull();
  });
});

describe('prepare me, from saved steps only', () => {
  it('separates what is still open from what is done', () => {
    const brief = prepareBrief([
      step({ action_text: 'Later', status: 'scheduled', scheduled_date: '2026-06-20' }),
      step({ action_text: 'Sooner', status: 'scheduled', scheduled_date: '2026-06-05' }),
      step({ action_text: 'No time yet' }),
      step({ action_text: 'Finished', status: 'completed' }),
      step({ action_text: 'Also finished', status: 'done' }),
    ]);
    expect(brief.open.map(s => s.action_text)).toEqual(['Sooner', 'Later', 'No time yet']);
    expect(brief.done).toHaveLength(2);
    expect(brief.line).toBe('3 still open, 2 done.');
  });

  it('says so plainly when everything is done or nothing was saved', () => {
    expect(prepareBrief([step({ status: 'done' })]).line).toBe('All 1 step is done.');
    expect(prepareBrief([]).line).toBe('No steps were saved from this conversation.');
  });
});
