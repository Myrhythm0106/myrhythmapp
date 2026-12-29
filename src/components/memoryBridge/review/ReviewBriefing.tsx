import { FileText, ChevronDown } from 'lucide-react';
import type { MeetingSummaryModel } from '../ExecutiveSummaryPanel';
import { CONVERSATION_FORMATS, readReviewMetadata, type ConversationFormat } from '../conversationFormat';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

/** A light, summary-first view of the existing saved conversation model. */
export function ReviewBriefing({ model, format = 'everyday', notes, recordingId }: { model: MeetingSummaryModel; format?: ConversationFormat; notes?: string; recordingId?: string }) {
  const saved = useQuery({
    queryKey: ['conversation-review-notes', recordingId], enabled: Boolean(recordingId),
    queryFn: async () => {
      const { data, error } = await supabase.from('voice_recordings').select('metadata').eq('id', recordingId!).maybeSingle();
      if (error) throw error;
      return readReviewMetadata(data?.metadata);
    },
  });
  const headings = CONVERSATION_FORMATS[saved.data?.format || format];
  const personalNotes = saved.data?.notes || notes;
  return (
    <section aria-label="Conversation summary" className="launch-card launch-accent-done mb-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-launch-ink">
        <FileText className="h-5 w-5 shrink-0" /> Conversation summary
      </h2>
      <p className="mt-2 text-base leading-relaxed text-foreground">{model.summary}</p>
      {saved.isLoading && <p role="status" className="mt-3 text-base">Loading your notes…</p>}
      {saved.isError && <button type="button" onClick={() => void saved.refetch()} className="min-h-14 text-base underline">Retry saved notes</button>}
      {personalNotes && <details className="mt-3 border-t border-border">
        <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-medium">My notes <ChevronDown className="h-4 w-4 shrink-0" /></summary>
        <p className="whitespace-pre-wrap break-words pb-3 text-base leading-relaxed">{personalNotes}</p>
        <p className="pb-3 text-base text-muted-foreground">Your notes are separate from the transcript and agreed steps.</p>
      </details>}
      {(model.decisions.length > 0 || model.openQuestions.length > 0) && (
        <details className="mt-3 border-t border-border">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-medium text-foreground">
            More context <ChevronDown className="h-4 w-4 shrink-0" />
          </summary>
          <div className="space-y-4 pb-2 text-base">
            {model.decisions.length > 0 && <div><h3 className="font-semibold">{headings.decisions}</h3><ul className="mt-2 list-disc space-y-2 pl-5">{model.decisions.map((item, i) => <li key={i} className="leading-relaxed">{item}</li>)}</ul></div>}
            {model.openQuestions.length > 0 && <div><h3 className="font-semibold">{headings.questions}</h3><ul className="mt-2 list-disc space-y-2 pl-5">{model.openQuestions.map((item, i) => <li key={i} className="leading-relaxed">{item}</li>)}</ul></div>}
          </div>
        </details>
      )}
    </section>
  );
}