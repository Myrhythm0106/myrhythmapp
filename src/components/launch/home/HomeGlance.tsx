import React from 'react';
import { ChevronDown, Clock, ListChecks, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Props {
  nextStep: React.ReactNode;
  energy: React.ReactNode;
  vision: React.ReactNode;
  later: React.ReactNode;
  waiting: React.ReactNode;
  followThrough: React.ReactNode;
  laterCount: number;
  waitingCount: number;
  doneCount: number;
}

/** One focal commitment; the rest is available without filling the day. */
export function HomeGlance(props: Props) {
  const [open, setOpen] = React.useState<string | null>(null);
  const rows = [
    { id: 'later', label: 'Later today', value: props.laterCount, icon: Clock, accent: 'launch-accent-time', content: props.later },
    { id: 'waiting', label: 'Waiting for a time', value: props.waitingCount, icon: ListChecks, accent: 'launch-accent-act', content: props.waiting },
    { id: 'follow', label: 'Follow-through', value: props.doneCount, icon: TrendingUp, accent: 'launch-accent-done', content: props.followThrough },
  ];
  return (
    <div className="launch-glance-grid">
      <div className="min-w-0" style={{ gridArea: 'step' }}>{props.nextStep}</div>
      <aside aria-label="My energy today" className="min-w-0" style={{ gridArea: 'energy' }}>{props.energy}</aside>
        <section aria-label="The rest of my day" className="launch-glance-strip rounded-2xl" style={{ gridArea: 'summary' }}>
          <div className="grid grid-cols-1 sm:grid-cols-3">
            {rows.map(({ id, label, value, icon: Icon, accent }) => (
              <button key={id} type="button" aria-expanded={open === id} aria-controls={`home-glance-${id}`}
                onClick={() => setOpen(open === id ? null : id)}
                className={cn('launch-glance-summary flex min-h-[64px] min-w-0 items-center gap-3 px-5 py-4 text-left sm:min-h-[96px] sm:flex-col sm:items-start sm:justify-center sm:gap-2', accent)}>
                <span className="flex shrink-0 items-center justify-between gap-3 sm:w-full"><Icon className="h-5 w-5 launch-accent-text" aria-hidden /><span className="text-xl font-semibold tabular-nums text-launch-ink-deep">{value}</span></span>
                <span className="flex w-full items-center justify-between gap-3 text-base font-medium leading-snug text-launch-ink-deep">{label}<ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform', open === id && 'rotate-180')} aria-hidden /></span>
              </button>
            ))}
          </div>
          {rows.map(row => open === row.id && <div key={row.id} id={`home-glance-${row.id}`} className="border-t border-launch-gold/25 p-5">{row.content}</div>)}
        </section>
      <div className="min-w-0" style={{ gridArea: 'vision' }}>{props.vision}</div>
    </div>
  );
}