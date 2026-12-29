// In-app reminders for conversation steps. Only the private scheduler may call this.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { decide, openDiaryId, whenLine, type DiaryState } from './reminderRules.ts';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });

  try {
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    const token = req.headers.get('x-reminder-scheduler') ?? '';
    const { data: allowed } = token
      ? await supabase.rpc('verify_reminder_scheduler', { p_token: token })
      : { data: false };
    if (allowed !== true) return json({ error: 'Unauthorised' }, 401);

    const now = new Date();
    const { data: due, error } = await supabase
      .from('action_reminders')
      .select('id, user_id, action_id, due_at, offset_days')
      .is('sent_at', null)
      .lte('due_at', now.toISOString())
      .order('due_at', { ascending: true })
      .limit(200);
    if (error) throw error;

    let sent = 0, retired = 0, failed = 0;

    for (const reminder of due ?? []) {
      const { data: action } = await supabase
        .from('extracted_actions')
        .select('id, action_text, status, archived_at')
        .eq('id', reminder.action_id)
        .maybeSingle();
      const { data: diaryRows } = await supabase
        .from('calendar_events')
        .select('id, status, reminder_status')
        .eq('extracted_action_id', reminder.action_id);
      const diary = (diaryRows ?? []) as DiaryState[];

      if (decide(reminder.due_at, action, diary, now) === 'send' && action) {
        // Shown only inside the signed-in app; same shape as a diary reminder so Done and Later work.
        const { error: noticeError } = await supabase.from('cross_device_notifications').insert({
          user_id: reminder.user_id,
          notification_type: 'reminder',
          device_source: 'server',
          data: {
            event_id: openDiaryId(diary),
            event_title: action.action_text,
            reminder_time: whenLine(reminder.offset_days ?? 0),
            extracted_action_id: reminder.action_id,
          },
          expires_at: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        });
        if (noticeError) {
          // Not delivered, so not marked: the next run tries again.
          console.error('send-action-reminders notice failed', reminder.id, noticeError.message);
          failed++;
          continue;
        }
        sent++;
      } else {
        retired++;
      }

      const { error: markError } = await supabase
        .from('action_reminders').update({ sent_at: now.toISOString() }).eq('id', reminder.id);
      if (markError) console.error('send-action-reminders mark failed', reminder.id, markError.message);
    }

    console.log(`send-action-reminders: ${due?.length ?? 0} due, ${sent} sent, ${retired} retired, ${failed} to retry`);
    return json({ processed: due?.length ?? 0, sent, retired, failed });
  } catch (e) {
    console.error('send-action-reminders error', e);
    return json({ error: 'Reminders could not be checked' }, 500);
  }
});
