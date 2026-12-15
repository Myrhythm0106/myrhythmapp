import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { localDay, withDailyPace, type DailyPace } from '@/launch/daily/dailySupport';
import { type useLaunchDailySupport } from './LaunchDailySupport';

const choices: { value: DailyPace; label: string }[] = [
  { value: 'full', label: 'Full' },
  { value: 'lighter', label: 'Lighter' },
  { value: 'one', label: 'Just one thing' },
];
const explanations: Record<DailyPace, string> = {
  full: 'Up to three priorities, with your usual Home details.',
  lighter: 'Up to two priorities. Extra details open when you choose.',
  one: 'One priority at a time. Everything else stays available in your diary.',
};

export function HomePaceControls({ state, update, pace, now, error, compact = false }: ReturnType<typeof useLaunchDailySupport> & { compact?: boolean }) {
  const [previous, setPrevious] = React.useState<{ pace: DailyPace; day: string } | null>(null);
  const [saved, setSaved] = React.useState(false);
  const day = localDay(now);
  React.useEffect(() => { setPrevious(null); setSaved(false); }, [day]);
  const choose = (next: DailyPace) => {
    if (next === pace) return;
    if (update(withDailyPace(state, next, now))) {
      setPrevious({ pace, day });
      setSaved(true);
    }
  };
  const undo = () => {
    if (previous && update(withDailyPace(state, previous.pace, now))) {
      setPrevious(null);
      setSaved(true);
    }
  };
  return <section aria-label="My day, my way" className="space-y-3">
    {!compact && <>
      <h2 className="text-lg font-semibold text-launch-ink-deep">My day, my way</h2>
      <p className="text-base text-launch-ink-deep/80">Choose how much you see today. Change it here whenever you like.</p>
    </>}
    <div role="group" aria-label="My pace today" className="grid grid-cols-3 gap-2">
      {choices.map(choice => <button key={choice.value} type="button" aria-pressed={pace === choice.value}
        onClick={() => choose(choice.value)}
        className={cn('flex min-h-[56px] items-center justify-center gap-1 rounded-2xl border px-2 py-3 text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-launch-teal',
          pace === choice.value ? 'border-launch-teal bg-launch-teal/10 text-launch-ink-deep' : 'border-launch-gold/30 bg-white text-launch-ink-deep hover:bg-launch-cream')}>
        {pace === choice.value && <Check className="h-4 w-4 shrink-0" aria-hidden />}
        <span>{choice.label}</span>
      </button>)}
    </div>
    <p className="text-base text-launch-ink-deep/80">{explanations[pace]} Your appointments and reminders stay unchanged. Full returns tomorrow.</p>
    <div role="status" aria-live="polite" className="flex flex-wrap items-center gap-2 text-base text-launch-ink">
      <span>{error ? 'Your choice could not be saved. Tap a pace to try again.' : saved && previous?.day === day ? 'Saved for today on this device.' : saved ? 'Your previous pace is restored.' : 'Your pace stays on this device for today.'}</span>
      {previous?.day === day && <button type="button" onClick={undo} className="inline-flex min-h-[56px] items-center gap-2 rounded-xl px-3 font-semibold text-launch-ink-deep hover:bg-launch-teal/10">
        <RotateCcw className="h-4 w-4" aria-hidden /> Undo
      </button>}
    </div>
  </section>;
}

/** Details stay accessible without competing with the chosen daily focus. */
export function HomePaceDetails({ pace, label, children }: { pace: DailyPace; label: string; children: React.ReactNode }) {
  if (pace === 'full') return <>{children}</>;
  return <details key={pace} className="launch-card rounded-3xl p-5">
    <summary className="flex min-h-[56px] cursor-pointer items-center text-base font-semibold text-launch-ink-deep">{label}</summary>
    <div className="mt-3">{children}</div>
  </details>;
}