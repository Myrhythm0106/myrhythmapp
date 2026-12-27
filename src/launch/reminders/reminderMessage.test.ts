import { describe, expect, it } from 'vitest';
import { buildReminderMessage, whenLine } from '../../../supabase/functions/send-scheduled-reminders/reminderMessage';
import { isReminderDue, leadMinutes } from '../../../supabase/functions/send-scheduled-reminders/reminderTiming';

const NOW = new Date('2026-06-03T09:00:00Z');

describe('private reminder email', () => {
  it('contains only the step and time, and opens the app for context', () => {
    const reminder = { step: 'Call the clinic', date: '2026-06-05', time: '13:00', conversationTitle: 'Private discussion', name: 'Private nurse', quote: 'Private original words' };
    const result = buildReminderMessage(reminder.step, reminder.date, reminder.time, NOW);
    expect(result.html).toContain('Call the clinic');
    expect(result.html).toContain('Friday 5 June at 1 pm');
    expect(result.html).toContain('Open MyRhythm to see the details');
    expect(result.html).toContain('Done, later or not today. You choose.');
    expect(result.text).toContain('Call the clinic');
    expect(JSON.stringify(result)).not.toMatch(/Private discussion|Private nurse|Private original words|don.t forget/i);
  });
  it('escapes step text rather than rendering supplied markup', () => {
    const result = buildReminderMessage('<script>bad</script>', '2026-06-05', '13:00', NOW);
    expect(result.html).not.toContain('<script>');
    expect(result.html).toContain('&lt;script&gt;');
  });
  it('says when in everyday words, never a raw date code', () => {
    expect(whenLine('2026-06-03', '14:30:00', NOW)).toBe('Today at 2:30 pm');
    expect(whenLine('2026-06-04', '09:00', NOW)).toBe('Tomorrow at 9 am');
    expect(whenLine('2026-06-05', '00:15', NOW)).toBe('Friday 5 June at 12:15 am');
    const result = buildReminderMessage('Call the clinic', '2026-06-03', '14:30:00', NOW);
    expect(result.subject).toBe('MyRhythm reminder: today at 2:30 pm');
    expect(JSON.stringify(result)).not.toContain('2026-06-03');
  });
  it('uses the UK day when deciding today, late in the evening', () => {
    // 23:30 UTC on 3 June is already 4 June in the UK (summer time).
    expect(whenLine('2026-06-04', '08:00', new Date('2026-06-03T23:30:00Z'))).toBe('Today at 8 am');
  });
});

describe('reminder timing the sender recognises', () => {
  it('reads timings saved from conversation steps and older reminders alike', () => {
    expect(leadMinutes('15_minutes')).toBe(15);
    expect(leadMinutes('30_minutes')).toBe(30);
    expect(leadMinutes('30_minutes_before')).toBe(30);
    expect(leadMinutes('2_hours')).toBe(120);
    expect(leadMinutes('1_hour_before')).toBe(60);
    expect(leadMinutes('1_days')).toBe(1440);
    expect(leadMinutes('1_day_before')).toBe(1440);
    expect(leadMinutes('soon')).toBeNull();
  });
  it('sends from the chosen lead until the item starts, never before or after', () => {
    expect(isReminderDue('15_minutes', 16)).toBe(false);
    expect(isReminderDue('15_minutes', 15)).toBe(true);
    expect(isReminderDue('15_minutes', 3)).toBe(true);
    expect(isReminderDue('15_minutes', 0)).toBe(false);
    expect(isReminderDue('15_minutes', -5)).toBe(false);
    expect(isReminderDue('unknown', 5)).toBe(false);
  });
  it('sends a day-before reminder only in its first hour', () => {
    expect(isReminderDue('1_days', 1430)).toBe(true);
    expect(isReminderDue('1_days', 1300)).toBe(false);
  });
});
