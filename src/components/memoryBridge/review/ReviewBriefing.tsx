import { FileText, ChevronDown } from 'lucide-react';
import type { MeetingSummaryModel } from '../ExecutiveSummaryPanel';

/** A light, summary-first view of the existing saved conversation model. */
export function ReviewBriefing({ model }: { model: MeetingSummaryModel }) {
  return (
    <section aria-label="Conversation summary" className="launch-card launch-accent-done mb-6 rounded-xl border border-border bg-card p-4 sm:p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-launch-ink">
        <FileText className="h-5 w-5 shrink-0" /> Conversation summary
      </h2>
      <p className="mt-2 text-base leading-relaxed text-foreground">{model.summary}</p>
      {(model.decisions.length > 0 || model.openQuestions.length > 0) && (
        <details className="mt-3 border-t border-border">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-medium text-foreground">
            More context <ChevronDown className="h-4 w-4 shrink-0" />
          </summary>
          <div className="space-y-4 pb-2 text-base">
            {model.decisions.length > 0 && <div><h3 className="font-semibold">Decisions captured</h3><ul className="mt-2 list-disc space-y-2 pl-5">{model.decisions.map((item, i) => <li key={i} className="leading-relaxed">{item}</li>)}</ul></div>}
            {model.openQuestions.length > 0 && <div><h3 className="font-semibold">Open questions</h3><ul className="mt-2 list-disc space-y-2 pl-5">{model.openQuestions.map((item, i) => <li key={i} className="leading-relaxed">{item}</li>)}</ul></div>}
          </div>
        </details>
      )}
    </section>
  );
}