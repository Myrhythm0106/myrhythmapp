import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { readSummaryCard, type StepRow } from '@/lib/memoryBridge/writeUp';

export interface ConversationAnswer { found: boolean; answer: string; quotes: string[]; fromNotes: boolean; unverified: boolean }

async function assist<T>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke('conversation-assist', { body });
  if (error) {
    let message = 'This is unavailable just now. Nothing in your conversation has changed.';
    if (error instanceof FunctionsHttpError) {
      try { const details = await error.context.json(); if (typeof details?.error === 'string') message = details.error; } catch { /* keep the calm default */ }
    }
    throw new Error(message);
  }
  return data as T;
}

/** The saved write-up, steps and questions for one conversation. Read only while its details are open. */
export function useConversationWriteUp(recordingId: string | undefined) {
  const client = useQueryClient();
  const key = ['conversation-write-up', recordingId];
  const query = useQuery({
    queryKey: key,
    enabled: Boolean(recordingId),
    queryFn: async () => {
      const meeting = await supabase.from('meeting_recordings')
        .select('id, summary_card, transcript, transcript_deleted_at')
        .eq('recording_id', recordingId!).order('created_at', { ascending: false }).limit(1).maybeSingle();
      if (meeting.error) throw meeting.error;
      if (!meeting.data) return { meetingId: null as string | null, card: null, words: null as string | null, wordsRemoved: false, actions: [] as StepRow[] };
      const actions = await supabase.from('extracted_actions')
        .select('id, action_text, status, archived_at, category, confidence_score, extraction_method, scheduled_date, completion_date')
        .eq('meeting_recording_id', meeting.data.id).order('created_at', { ascending: true });
      if (actions.error) throw actions.error;
      const removed = Boolean(meeting.data.transcript_deleted_at);
      return {
        meetingId: meeting.data.id as string,
        card: readSummaryCard((meeting.data as { summary_card?: unknown }).summary_card),
        words: removed ? null : (meeting.data.transcript as string | null),
        wordsRemoved: removed,
        actions: (actions.data ?? []) as StepRow[],
      };
    },
  });

  const make = useMutation({
    mutationFn: () => assist<{ card: unknown }>({ mode: 'writeup', meetingId: query.data?.meetingId }),
    onSuccess: (result) => {
      client.setQueryData(key, (old: typeof query.data) => old ? { ...old, card: readSummaryCard(result.card) } : old);
    },
  });
  const ask = useMutation({
    mutationFn: (question: string) => assist<ConversationAnswer>({ mode: 'ask', meetingId: query.data?.meetingId, question }),
  });
  return { query, make, ask };
}
