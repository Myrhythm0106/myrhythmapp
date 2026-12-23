import { supabase } from '@/integrations/supabase/client';

/** Caller-scoped client and RLS check access to both records; never fetch a transcript for the glance. */
export async function loadReminderSource(actionId: string, db = supabase) {
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data: action, error } = await db.from('extracted_actions')
    .select('id,meeting_recording_id,source_quote,transcript_excerpt,reference_code')
    .eq('id', actionId).maybeSingle();
  if (error || !action?.meeting_recording_id) return null;
  const { data: meeting, error: meetingError } = await db.from('meeting_recordings')
    .select('id,created_at,transcript_deleted_at')
    .eq('id', action.meeting_recording_id).maybeSingle();
  if (meetingError || !meeting) return null;
  return {
    actionId: action.id, meetingId: meeting.id, date: meeting.created_at,
    referenceCode: action.reference_code,
    // Never pass a stale excerpt to the disclosure after removal.
    quote: meeting.transcript_deleted_at ? null : (action.source_quote || action.transcript_excerpt),
  };
}
