import { useState } from 'react';
import { ChevronDown, Check, Circle, Copy, FileText, Loader2, Mail, MessageCircleQuestion } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useConversationWriteUp } from '@/hooks/useConversationWriteUp';
import { guidance, ownSteps, prepareBrief, stepState, writeUpText } from '@/lib/memoryBridge/writeUp';

const READY_QUESTIONS = ['What did I agree to do?', 'What dates were mentioned?', 'What should I ask next time?'];
const fold = 'flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-medium text-launch-ink-deep';

interface Props { recordingId: string; title: string; dateLabel?: string; notes?: string }

/** One write-up for a saved conversation: summary, my steps, key points, then Prepare me, Ask and Share on tap. */
export function ConversationWriteUp({ recordingId, title, dateLabel, notes }: Props) {
  const { query, make, ask } = useConversationWriteUp(recordingId);
  const [question, setQuestion] = useState('');
  const [asked, setAsked] = useState('');
  const [includeWords, setIncludeWords] = useState(false);

  if (query.isLoading) return <p role="status" className="text-base text-launch-ink">Opening my write-up…</p>;
  if (query.isError) return <div className="text-base text-launch-ink">
    <p>I could not open this write-up. Nothing has been changed.</p>
    <Button variant="outline" className="mt-2 min-h-14 text-base" onClick={() => void query.refetch()}>Try again</Button>
  </div>;
  const data = query.data;
  if (!data?.meetingId) return null;

  const steps = ownSteps(data.actions);
  const keep = guidance(data.actions);
  const brief = prepareBrief(data.actions);
  const canRead = Boolean(data.words && data.words.trim().length >= 40);
  const text = writeUpText({ title, dateLabel, card: data.card, actions: data.actions, notes, fullWords: includeWords ? data.words : null });

  const send = (value: string) => {
    const wanted = value.trim();
    if (wanted.length < 3 || ask.isPending) return;
    setAsked(wanted);
    ask.mutate(wanted);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); toast.success('Write-up copied.'); }
    catch { toast.error('I could not copy it. Please try Send by email.'); }
  };

  return (
    <section aria-label="My write-up" className="launch-card launch-accent-done rounded-xl border border-border bg-card p-4 sm:p-5">
      <h3 className="flex items-center gap-2 text-lg font-semibold text-launch-ink-deep"><FileText className="h-5 w-5 shrink-0" aria-hidden="true" /> My write-up</h3>

      {data.card ? (
        <p className="mt-2 text-base leading-relaxed text-foreground">{data.card.summary}</p>
      ) : canRead ? (
        <div className="mt-2">
          <p className="text-base leading-relaxed text-launch-ink">Get a short summary and key points{notes?.trim() ? ', with your own notes included' : ''}.</p>
          <Button onClick={() => make.mutate()} disabled={make.isPending} className="mt-3 min-h-14 h-auto w-full whitespace-normal bg-brand-orange-500 text-base font-semibold text-white hover:bg-brand-orange-600 sm:w-auto">
            {make.isPending ? <><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Writing it up…</> : 'Make my write-up'}
          </Button>
          {make.isError && <p role="alert" className="mt-2 text-base text-launch-ink">{make.error.message}</p>}
        </div>
      ) : (
        <p className="mt-2 text-base leading-relaxed text-launch-ink">{data.wordsRemoved ? 'The words from this conversation have been removed. Your saved steps are still here.' : 'This conversation has no written words yet.'}</p>
      )}

      {steps.length > 0 && <div className="mt-4">
        <h4 className="text-base font-semibold text-launch-ink-deep">What I was asked or agreed to do</h4>
        <ul className="mt-2 space-y-2">
          {steps.map(step => {
            const done = stepState(step) === 'done';
            return <li key={step.id} className="flex items-start gap-2 text-base leading-relaxed">
              {done ? <Check className="mt-1 h-4 w-4 shrink-0 text-launch-teal" aria-hidden="true" /> : <Circle className="mt-1 h-4 w-4 shrink-0 text-launch-ink/50" aria-hidden="true" />}
              <span className="min-w-0 break-words">{step.action_text} <span className="text-launch-ink/70">({done ? 'done' : step.status === 'scheduled' ? 'in my Diary' : 'no time chosen yet'})</span></span>
            </li>;
          })}
        </ul>
      </div>}

      {(data.card?.keyPoints.length || keep.length) ? <details className="mt-3 border-t border-border">
        <summary className={fold}>Key points <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /></summary>
        <ul className="space-y-3 pb-3">
          {data.card?.keyPoints.map((point, index) => <li key={index} className="text-base leading-relaxed">
            <span className="break-words">{point.text}</span>
            {point.source === 'my_notes' && <span className="ml-2 inline-block rounded-full border border-launch-gold/50 bg-launch-gold/10 px-2 py-0.5 text-sm font-medium text-launch-ink-deep">From my notes</span>}
          </li>)}
          {keep.map(item => <li key={item.id} className="text-base leading-relaxed break-words">{item.action_text} <span className="text-launch-ink/70">(good to know)</span></li>)}
        </ul>
      </details> : null}

      <details className="border-t border-border">
        <summary className={fold}>Prepare me for next time <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /></summary>
        <div className="space-y-3 pb-3 text-base leading-relaxed">
          <p className="font-medium text-launch-ink-deep">{brief.line}</p>
          {brief.open.length > 0 && <div><p className="font-semibold">Still open</p><ul className="mt-1 list-disc space-y-1 pl-5">{brief.open.map(step => <li key={step.id} className="break-words">{step.action_text}</li>)}</ul></div>}
          {brief.done.length > 0 && <div><p className="font-semibold">Done</p><ul className="mt-1 list-disc space-y-1 pl-5">{brief.done.map(step => <li key={step.id} className="break-words">{step.action_text}</li>)}</ul></div>}
        </div>
      </details>

      {canRead && <details className="border-t border-border">
        <summary className={fold}><span className="flex items-center gap-2"><MessageCircleQuestion className="h-5 w-5 shrink-0" aria-hidden="true" /> Ask about this conversation</span> <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /></summary>
        <div className="space-y-3 pb-3">
          <div className="flex flex-wrap gap-2">
            {READY_QUESTIONS.map(ready => <Button key={ready} type="button" variant="outline" disabled={ask.isPending} onClick={() => send(ready)} className="min-h-14 h-auto whitespace-normal text-base">{ready}</Button>)}
          </div>
          <form onSubmit={event => { event.preventDefault(); send(question); }} className="flex flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor={`ask-${recordingId}`}>My own question</label>
            <input id={`ask-${recordingId}`} value={question} onChange={event => setQuestion(event.target.value)} maxLength={300} placeholder="Or type my own question"
              className="min-h-14 w-full min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-base" />
            <Button type="submit" disabled={ask.isPending || question.trim().length < 3} className="min-h-14 text-base">Ask</Button>
          </form>
          <div aria-live="polite" className="text-base leading-relaxed">
            {ask.isPending && <p role="status" className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Looking in this conversation…</p>}
            {ask.isError && <p role="alert">{ask.error.message}</p>}
            {ask.data && !ask.isPending && <div className="rounded-lg border border-launch-teal/30 bg-launch-teal/5 p-3">
              <p className="text-sm font-medium text-launch-ink/70">{asked}</p>
              <p className="mt-1 break-words">{ask.data.answer || 'This conversation does not say.'}</p>
              {ask.data.quotes.length > 0 && <div className="mt-2"><p className="text-sm font-semibold">The words this comes from</p>
                <ul className="mt-1 space-y-1">{ask.data.quotes.map((quote, index) => <li key={index} className="break-words border-l-2 border-launch-gold/60 pl-2 italic">“{quote}”</li>)}</ul></div>}
              {ask.data.fromNotes && <p className="mt-2 text-sm">Part of this comes from my own notes.</p>}
              {ask.data.unverified && <p className="mt-2 text-sm">I could not point to the exact words, so please check the transcript before relying on this.</p>}
            </div>}
          </div>
          <p className="text-sm text-launch-ink/70">Answers come only from this conversation and are not saved.</p>
        </div>
      </details>}

      <details className="border-t border-border">
        <summary className={fold}>Share my write-up <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" /></summary>
        <div className="space-y-3 pb-1">
          {canRead && <label className="flex min-h-14 cursor-pointer items-center gap-3 text-base">
            <input type="checkbox" checked={includeWords} onChange={event => setIncludeWords(event.target.checked)} className="h-5 w-5" />
            Include the full words
          </label>}
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => void copy()} className="min-h-14 text-base"><Copy className="h-4 w-4" aria-hidden="true" /> Copy write-up</Button>
            <Button type="button" variant="outline" asChild className="min-h-14 text-base">
              <a href={`mailto:?subject=${encodeURIComponent(`MyRhythm, ${title}`)}&body=${encodeURIComponent(text)}`}><Mail className="h-4 w-4" aria-hidden="true" /> Send by email</a>
            </Button>
          </div>
          <p className="text-sm text-launch-ink/70">Email opens in your own mail app, so you choose who receives it.</p>
        </div>
      </details>
    </section>
  );
}
