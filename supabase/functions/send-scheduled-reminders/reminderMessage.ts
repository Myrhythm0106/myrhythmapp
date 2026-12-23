/** No conversation metadata accepted: outside the app, context stays private. */
export function buildReminderMessage(step: string, date: string, time: string) {
  const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
  return {
    subject: 'Your MyRhythm reminder',
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px">
      <h2>Your MyRhythm reminder</h2>
      <p>${escape(step)}</p><p>${escape(date)} at ${escape(time)}</p>
      <p>Done, later or not today. You choose.</p>
      <p><a href="https://myrhythmapp.com/launch/home">Open MyRhythm to see the details</a></p>
      <p><a href="https://myrhythmapp.com/launch/settings">Reminder settings</a></p>
    </div>`,
  };
}
