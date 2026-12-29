import { useEffect, useRef, useState } from 'react';
import { Bookmark, ChevronDown, ListChecks, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { clock, freshnessLabel, recentSegments, type KeyPoint, type LiveSegment } from '@/lib/memoryBridge/liveWords';
import type { LiveStatus, NotesStatus } from '@/hooks/memoryBridge/useLiveReference';

const outline = 'min-h-14 h-auto whitespace-normal rounded-md border-launch-teal/50 bg-card text-base text-launch-ink hover:bg-launch-teal/10';

/** The opt-in switch, shown before and during a recording. Off until the person turns it on. */
export function LiveReferenceChoice({ enabled, onChange, disabled = false }: {
  enabled: boolean; onChange: (value: boolean) => void; disabled?: boolean;
}) {
  return <div className="mx-auto my-5 max-w-xl rounded-xl border border-launch-teal/30 bg-card p-4 text-left">
    <label htmlFor="live-reference" className="flex min-h-14 flex-wrap cursor-pointer items-center justify-between gap-3 text-base font-semibold text-launch-ink">
      <span className="min-w-0 flex-1 basis-[150px]">Notes while recording</span>
      <Switch id="live-reference" className="shrink-0" checked={enabled} onCheckedChange={onChange} disabled={disabled} />
    </label>
    <p className="text-base leading-relaxed text-launch-ink">
      See what was said without stopping. When this is on, sound is sent for processing as you record.
    </p>
    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
      Live notes are not saved. Record only with everyone’s permission.
    </p>
  </div>;
}

function statusLine(status: LiveStatus, recording: boolean) {
  if (!recording) return 'Recording has stopped. These notes are not saved.';
  if (status === 'live') return 'Listening. Recording continues.';
  if (status === 'connecting') return 'Getting ready. Recording continues.';
  if (status === 'paused') return 'Paused. Words start again when you continue.';
  if (status === 'unavailable') return 'Live words unavailable. Recording continues.';
  return '';
}

export function LiveReference({ recording, status, segments, interim, points, notesStatus, seconds, fullWordsOpen, onFullWordsOpenChange, onCatchUp, onRetry, onMark }: {
  recording: boolean; status: LiveStatus; segments: LiveSegment[]; interim: string; points: KeyPoint[];
  notesStatus: NotesStatus; seconds: number; fullWordsOpen: boolean; onFullWordsOpenChange: (open: boolean) => void;
  onCatchUp: () => void; onRetry: () => void; onMark: (seconds: number) => void;
}) {
  const [caughtUpAt, setCaughtUpAt] = useState<number | null>(null);
  const [openPoint, setOpenPoint] = useState<number | null>(null);
  const [following, setFollowing] = useState(true);
  const [marked, setMarked] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Stay with the newest words only while the person has not scrolled back.
  useEffect(() => {
    const el = scrollRef.current;
    if (el && following) el.scrollTop = el.scrollHeight;
  }, [segments, interim, following, fullWordsOpen]);

  const last = segments[segments.length - 1];
  const recent = caughtUpAt === null ? [] : recentSegments(segments, caughtUpAt);
  const byId = new Map(segments.map(s => [s.id, s]));

  return <section aria-label="Notes while recording" className="mx-auto my-5 max-w-xl rounded-xl border border-launch-teal/30 bg-card p-4 text-left">
    <p className="text-base font-medium text-launch-ink" role="status">{statusLine(status, recording)}</p>
    {recording && status === 'unavailable' && (
      <Button variant="outline" className={`${outline} mt-3 w-full`} onClick={onRetry}>Try live words again</Button>
    )}

    {recording && <Button variant="outline" disabled={notesStatus === 'loading'} className={`${outline} mt-3 w-full border-2 font-semibold`} onClick={() => { setCaughtUpAt(seconds); onCatchUp(); }}>
      {notesStatus === 'loading' ? <Loader2 className="h-5 w-5 animate-spin" /> : <ListChecks className="h-5 w-5" />}
      Catch me up
    </Button>}
    <p className="mt-2 text-base text-muted-foreground">{freshnessLabel(seconds, last ? last.atSeconds : null)}</p>

    {caughtUpAt !== null && recording && <div className="mt-4 rounded-lg bg-launch-teal/5 p-3">
      <h2 className="text-base font-semibold text-launch-ink">The last few minutes</h2>
      {recent.length
        ? <div tabIndex={0} aria-label="Recent words" className="mt-2 max-h-56 overflow-y-auto space-y-2">{recent.map(s => <p key={s.id} className="text-base leading-relaxed text-launch-ink"><span className="text-muted-foreground">{clock(s.atSeconds)} </span>{s.text}</p>)}</div>
        : <p className="mt-2 text-base text-muted-foreground">No finished words in the last few minutes yet.</p>}
      <Button variant="ghost" className="mt-2 min-h-14 text-base underline underline-offset-4" onClick={() => setCaughtUpAt(null)}>Close</Button>
    </div>}

    <h2 className="mt-5 text-base font-semibold text-launch-ink">Key points so far</h2>
    <p className="text-base text-muted-foreground">Live notes may contain mistakes. They are not saved.</p>
    {notesStatus === 'paused' && <p className="mt-2 text-base font-medium text-launch-ink" role="status">Notes paused. {recording ? 'Recording continues. ' : ''}Tap Catch me up to try again.</p>}
    {points.length === 0
      ? <p className="mt-2 text-base text-muted-foreground">{notesStatus === 'loading' ? 'Writing the first points…' : 'Points appear here as the conversation goes on, or when you tap Catch me up.'}</p>
      : <ul className="mt-3 space-y-2">{points.slice(-3).map(point => {
        const open = openPoint === point.id;
        return <li key={point.id} className="rounded-lg border border-launch-gold/30">
          <button type="button" aria-expanded={open} onClick={() => setOpenPoint(open ? null : point.id)} className="flex min-h-14 w-full items-center justify-between gap-3 p-3 text-left text-base leading-relaxed text-launch-ink">
            <span className="break-words">{point.text}</span>
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && <div className="border-t border-launch-gold/30 p-3">
            <p className="text-base font-medium text-muted-foreground">Words this came from</p>
            {point.sourceIds.map(id => byId.get(id)).filter(Boolean).map(s => <p key={s!.id} className="mt-1 text-base leading-relaxed text-launch-ink"><span className="text-muted-foreground">{clock(s!.atSeconds)} </span>{s!.text}</p>)}
          </div>}
        </li>;
      })}</ul>}
    {points.length > 3 && <details className="mt-3 border-t border-launch-gold/30">
      <summary className="flex min-h-14 cursor-pointer items-center text-base font-semibold text-launch-ink">Earlier key points ({points.length - 3})</summary>
      <ul className="space-y-3 pb-3">{points.slice(0, -3).map(point => <li key={point.id} className="rounded-lg border border-launch-gold/30 p-3 text-base leading-relaxed text-launch-ink">
        <p>{point.text}</p>
        <details><summary className="flex min-h-14 cursor-pointer items-center font-semibold">Words this came from</summary>{point.sourceIds.map(id => byId.get(id)).filter(Boolean).map(s => <p key={s!.id} className="mt-2"><span className="text-muted-foreground">{clock(s!.atSeconds)} </span>{s!.text}</p>)}</details>
      </li>)}</ul>
    </details>}

    <div className="mt-5 flex flex-wrap gap-3">
      <Button variant="outline" className={`${outline} flex-1`} aria-expanded={fullWordsOpen} onClick={() => onFullWordsOpenChange(!fullWordsOpen)}>
        {fullWordsOpen ? 'Hide full words' : 'Show full words'}
      </Button>
      {recording && <Button variant="outline" className={`${outline} flex-1`} onClick={() => { onMark(seconds); setMarked(seconds); }}>
        <Bookmark className="h-5 w-5" />Mark this moment
      </Button>}
    </div>
    {marked !== null && <p className="mt-2 text-base text-muted-foreground" role="status">Marked {clock(marked)} in My notes.</p>}

    {fullWordsOpen && <div className="mt-3">
      <div
        ref={scrollRef}
        tabIndex={0}
        aria-label="Full words so far"
        onScroll={event => {
          const el = event.currentTarget;
          setFollowing(el.scrollHeight - el.scrollTop - el.clientHeight < 40);
        }}
        className="max-h-72 overflow-y-auto rounded-lg border border-launch-gold/30 bg-background p-3"
      >
        {segments.length === 0 && !interim && <p className="text-base text-muted-foreground">Words appear here a moment after they are said.</p>}
        {segments.map(s => <p key={s.id} className="mb-2 text-base leading-relaxed text-launch-ink"><span className="text-muted-foreground">{clock(s.atSeconds)} </span>{s.text}</p>)}
        {interim && <p className="text-base italic leading-relaxed text-muted-foreground" aria-hidden="true">{interim}…</p>}
      </div>
      {!following && recording && <Button variant="outline" className={`${outline} mt-2 w-full`} onClick={() => setFollowing(true)}>Back to live</Button>}
      <p className="mt-2 text-base text-muted-foreground">Live words can contain mistakes. The saved transcript is checked again after you stop and may differ.</p>
    </div>}
  </section>;
}
