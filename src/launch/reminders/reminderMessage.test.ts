import { describe, expect, it } from 'vitest';
import { buildReminderMessage } from '../../../supabase/functions/send-scheduled-reminders/reminderMessage';
describe('private reminder email', () => {
  it('contains only the step and time, and opens the app for context', () => {
    const reminder = { step: 'Call the clinic', date: '2026-06-05', time: '13:00', conversationTitle: 'Private discussion', name: 'Private nurse', quote: 'Private original words' };
    const result = buildReminderMessage(reminder.step, reminder.date, reminder.time);
    expect(result.html).toContain('Call the clinic');
    expect(result.html).toContain('2026-06-05 at 13:00');
    expect(result.html).toContain('Open MyRhythm to see the details');
    expect(result.html).toContain('Done, later or not today. You choose.');
    expect(JSON.stringify(result)).not.toMatch(/Private discussion|Private nurse|Private original words|don.t forget/i);
  });
  it('escapes step text rather than rendering supplied markup', () => {
    const result = buildReminderMessage('<script>bad</script>', '2026-06-05', '13:00');
    expect(result.html).not.toContain('<script>');
    expect(result.html).toContain('&lt;script&gt;');
  });
});
