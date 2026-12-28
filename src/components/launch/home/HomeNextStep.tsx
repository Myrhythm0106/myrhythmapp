import React from 'react';
import { ArrowRight, CalendarPlus, Check, Clock, MessageSquareText, Mic } from 'lucide-react';
import { format } from 'date-fns';
import type { LaunchCalendarEvent } from '@/hooks/useLaunchCalendarEvents';

export function homeTime(time?: string | null) {
  if (!time) return 'Any time';
  const [hours, minutes] = time.split(':').map(Number);
  return format(new Date(2000, 0, 1, hours || 0, minutes || 0), 'h:mm a');
}

interface Props {
  event: LaunchCalendarEvent | null;
  allDone: boolean;
  onToggle: (event: LaunchCalendarEvent) => void;
  onReschedule: (event: LaunchCalendarEvent) => void;
  onConversation: (event: LaunchCalendarEvent) => void;
  onPlan: () => void;
  onRecord?: () => void;
}

/** The single current commitment. Secondary items stay outside this card. */
export function HomeNextStep({ event, allDone, onToggle, onReschedule, onConversation, onPlan, onRecord }: Props) {
  return (
    <section aria-label="Your next step" className={`launch-card launch-card-hero ${allDone && !event ? 'launch-accent-done' : 'launch-accent-act'} rounded-2xl p-6 sm:p-8`}>
      <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-launch-ink-deep sm:text-3xl"><span className="launch-badge">{allDone && !event ? <Check className="h-5 w-5" aria-hidden /> : <ArrowRight className="h-5 w-5" aria-hidden />}</span>Your next step</h2>
      {event ? (
        <div className="mt-6">
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-launch-ink">
            <Clock className="h-4 w-4 text-launch-teal" aria-hidden />
            Today · {homeTime(event.time)}{event.end_time ? ` to ${homeTime(event.end_time)}` : ''}
          </p>
          <h3 className="mt-3 break-words text-3xl font-semibold leading-tight tracking-[-0.03em] text-launch-ink-deep sm:text-4xl">{event.title}</h3>
          {event.description && <p className="mt-3 max-w-2xl text-base leading-relaxed text-launch-ink-deep/75">{event.description}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {event.status !== 'done' && (
              <button type="button" onClick={() => onToggle(event)}
                className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-brand-orange-500 px-5 font-semibold text-primary-foreground hover:bg-brand-orange-600">
                <Check className="h-5 w-5" aria-hidden /> Mark done
              </button>
            )}
            <button type="button" onClick={() => onReschedule(event)}
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl border border-launch-teal/45 bg-launch-ivory px-5 font-semibold text-launch-ink-deep hover:bg-launch-cream">
              <CalendarPlus className="h-5 w-5" aria-hidden /> Reschedule
            </button>
            {event.sourceRecordingId && (
              <button type="button" onClick={() => onConversation(event)}
                className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl px-3 font-semibold text-launch-ink hover:bg-launch-teal/10">
                <MessageSquareText className="h-5 w-5" aria-hidden /> View conversation <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-5">
          <p className="text-lg text-launch-ink-deep/80">
            {allDone ? 'Everything in your diary is done. The rest of the day is yours.' : 'Nothing needs your attention right now. Your day is open.'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
          {!allDone && onRecord && <button type="button" onClick={onRecord}
            className="mt-5 inline-flex min-h-[56px] items-center gap-2 rounded-xl bg-brand-orange-500 px-5 font-semibold text-primary-foreground hover:bg-brand-orange-600"><Mic className="h-5 w-5" aria-hidden /> Record</button>}
          <button type="button" onClick={onPlan}
            className="mt-5 inline-flex min-h-[56px] items-center gap-2 rounded-xl border border-launch-teal/45 px-5 font-semibold text-launch-ink hover:bg-launch-cream">
            <CalendarPlus className="h-5 w-5" aria-hidden /> {allDone ? 'Open my day' : 'Plan my day'}
          </button>
          </div>
        </div>
      )}
    </section>
  );
}
