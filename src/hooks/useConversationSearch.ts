import { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { readReviewMetadata } from '@/components/memoryBridge/conversationFormat';
import { buildSearchSections } from '@/lib/memoryBridge/conversationLibrary';

interface SearchableRecording { id: string; transcription?: string | null; metadata?: unknown }

/**
 * The words inside my saved conversations, for the library search.
 * Nothing is fetched until the search box is used, and only my own rows are read.
 */
export function useConversationSearch(userId: string | undefined, recordings: SearchableRecording[]) {
  const [wanted, setWanted] = useState(false);
  const start = useCallback(() => setWanted(true), []);
  const query = useQuery({
    queryKey: ['conversation-search', userId, recordings.length],
    enabled: Boolean(userId) && wanted && recordings.length > 0,
    staleTime: 60_000,
    queryFn: async () => {
      const [meetings, actions] = await Promise.all([
        supabase.from('meeting_recordings').select('id, recording_id, transcript, transcript_deleted_at').eq('user_id', userId!),
        supabase.from('extracted_actions').select('meeting_recording_id, action_text').eq('user_id', userId!),
      ]);
      if (meetings.error) throw meetings.error;
      if (actions.error) throw actions.error;
      return { meetings: meetings.data ?? [], actions: actions.data ?? [] };
    },
  });
  const sections = useMemo(() => buildSearchSections(
    recordings.map(recording => ({ id: recording.id, transcription: recording.transcription, notes: readReviewMetadata(recording.metadata).notes })),
    query.data?.meetings ?? [], query.data?.actions ?? [],
  ), [recordings, query.data]);
  return { sections, loading: wanted && query.isLoading, failed: query.isError, start };
}
