const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "Today at 1 pm", "Tomorrow at 9:30 am" or "Friday 5 June at 1 pm": words, never raw date codes. Diary times are UK wall-clock. */
export function whenLine(date: string, time: string, now: Date = new Date()): string {
  const [y, m, d] = date.split('-').map(Number);
  const [hh, mm] = (time || '09:00').split(':').map(Number);
  const clock = `${hh % 12 || 12}${mm ? `:${String(mm).padStart(2, '0')}` : ''} ${hh < 12 ? 'am' : 'pm'}`;
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const [ty, tm, td] = today.split('-').map(Number);
  const daysAway = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(ty, tm - 1, td)) / 86_400_000);
  const day = daysAway === 0 ? 'Today' : daysAway === 1 ? 'Tomorrow'
    : `${DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${d} ${MONTHS[m - 1]}`;
  return `${day} at ${clock}`;
}

/**
 * One-glance reminder email: the step, when, the choices, one button.
 * No conversation metadata accepted: outside the app, context stays private.
 */
export function buildReminderMessage(step: string, date: string, time: string, now: Date = new Date()) {
  const when = whenLine(date, time, now);
  const open = 'https://myrhythmapp.com/launch/home';
  const settings = 'https://myrhythmapp.com/launch/settings';
  return {
    subject: `MyRhythm reminder: ${when.charAt(0).toLowerCase()}${when.slice(1)}`,
    text: `MyRhythm reminder\n\n${step}\n${when}\n\nDone, later or not today. You choose.\n\nOpen MyRhythm to see the details: ${open}\n\nChange how MyRhythm reminds you: ${settings}`,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#1F2A26;background:#ffffff">
      <p style="margin:0 0 16px;font-size:16px;font-weight:bold;color:#0F6B52">MyRhythm reminder</p>
      <p style="margin:0 0 8px;font-size:26px;line-height:1.3;font-weight:bold">${escape(step)}</p>
      <p style="margin:0 0 24px;font-size:20px;line-height:1.4">${escape(when)}</p>
      <p style="margin:0 0 24px;font-size:18px;line-height:1.5">Done, later or not today. You choose.</p>
      <p style="margin:0 0 32px"><a href="${open}" style="display:inline-block;padding:18px 24px;border-radius:12px;background:#0F6B52;color:#ffffff;font-size:18px;font-weight:bold;text-decoration:none">Open MyRhythm to see the details</a></p>
      <p style="margin:0;font-size:16px;line-height:1.5;color:#4B5953"><a href="${settings}" style="color:#0F6B52">Change how MyRhythm reminds you</a></p>
    </div>`,
  };
}
