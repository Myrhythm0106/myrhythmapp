import React from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { LaunchCalendarEvent } from '@/hooks/useLaunchCalendarEvents';
import { cn } from '@/lib/utils';
import { homeTime } from './HomeNextStep';

interface Props {
  events: LaunchCalendarEvent[];
  nextStepId?: string;
  onOpen: (event: LaunchCalendarEvent) => void;
  onOpenCalendar: () => void;
  peakHours?: string[] | null;
}

/** A short, time-ordered companion to the current priority. */
export function HomeRhythm({ events, nextStepId, onOpen, onOpenCalendar, peakHours }: Props) {
  const items = [...events].sort((a, b) => (a.time || '23:59').localeCompare(b.time || '23:59'));
  const visible = items.slice(0, 4);
  return (
    <section aria-label="Today's rhythm" className="launch-card launch-accent-time rounded-2xl p-6">
      <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-launch-ink-deep"><span className="launch-badge"><CalendarDays className="h-5 w-5" aria-hidden /></span>Today's rhythm</h2>
      {!!peakHours?.length && <p className="mt-4 rounded-xl bg-launch-gold/15 px-4 py-3 text-sm font-medium text-launch-ink-deep">Your focus time · {peakHours[0]}–{peakHours[peakHours.length - 1]}</p>}
      {visible.length ? (
        <ol className="mt-4 divide-y divide-launch-gold/20">
          {visible.map(event => (
            <li key={event.id}>
              <button type="button" onClick={() => onOpen(event)}
                className={cn('grid min-h-[64px] w-full grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 rounded-lg px-1 py-2 text-left hover:bg-launch-cream/70',
                  event.id === nextStepId && 'bg-launch-teal/15 ring-1 ring-inset ring-launch-teal/25')}>
                <span className="text-sm font-semibold tabular-nums text-launch-ink">{homeTime(event.time)}</span>
                <span className={cn('break-words text-base text-launch-ink-deep', event.status === 'done' && 'text-launch-ink/50 line-through')}>{event.title}</span>
              </button>
            </li>
          ))}
        </ol>
      ) : <p className="mt-4 text-base text-launch-ink-deep/75">Nothing booked. There is space to choose your own pace.</p>}
      {items.length > visible.length && <p className="mt-2 text-sm text-launch-ink-deep/65">+ {items.length - visible.length} more in your calendar</p>}
      <button type="button" onClick={onOpenCalendar}
        className="mt-4 inline-flex min-h-[56px] items-center gap-2 rounded-xl px-2 font-semibold text-launch-ink hover:bg-launch-teal/10">
        <CalendarDays className="h-5 w-5 text-launch-teal" aria-hidden /> Open calendar <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
    </section>
  );
}
