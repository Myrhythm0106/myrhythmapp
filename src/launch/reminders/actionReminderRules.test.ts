import { describe, expect, it } from 'vitest';
import { decide, isFinished, openDiaryId, whenLine } from '../../../supabase/functions/send-action-reminders/reminderRules';

const now = new Date('2026-06-03T09:05:00Z');
const open = { status: 'scheduled', archived_at: null };
const diaryOpen = { id: 'd1', status: 'pending', reminder_status: 'pending' };

describe('conversation step reminders', () => {
  it('sends a reminder that has just come due on an open step', () => {
    expect(decide('2026-06-03T09:00:00Z', open, [diaryOpen], now)).toBe('send');
  });
  it('never reminds about a step that is done, let go or archived', () => {
    expect(decide('2026-06-03T09:00:00Z', { status: 'done', archived_at: null }, [], now)).toBe('retire');
    expect(decide('2026-06-03T09:00:00Z', { status: 'scheduled', archived_at: '2026-06-02T10:00:00Z' }, [], now)).toBe('retire');
    expect(decide('2026-06-03T09:00:00Z', open, [{ id: 'd1', status: 'pending', reminder_status: 'let_go' }], now)).toBe('retire');
    expect(decide('2026-06-03T09:00:00Z', open, [{ id: 'd1', status: 'done', reminder_status: 'pending' }], now)).toBe('retire');
    expect(decide('2026-06-03T09:00:00Z', null, [], now)).toBe('retire');
  });
  it('retires a reminder more than a day late instead of sending a pile of old notices', () => {
    expect(decide('2026-06-01T09:00:00Z', open, [diaryOpen], now)).toBe('retire');
    expect(decide('2026-06-02T10:00:00Z', open, [diaryOpen], now)).toBe('send');
  });
  it('treats an open step as open even when nothing is in the diary', () => {
    expect(isFinished(open, [])).toBe(false);
  });
  it('points Done and Later at the open diary item, not a closed or carried one', () => {
    expect(openDiaryId([{ id: 'old', status: 'carried', reminder_status: 'pending' }, diaryOpen])).toBe('d1');
    expect(openDiaryId([])).toBeUndefined();
  });
  it('says when the step is due in plain words', () => {
    expect(whenLine(-3)).toBe('Due in 3 days');
    expect(whenLine(-1)).toBe('Due in 1 day');
    expect(whenLine(0)).toBe('Due today');
    expect(whenLine(1)).toBe('Still open, 1 day past its date');
  });
});
