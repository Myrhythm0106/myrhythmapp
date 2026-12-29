import React from 'react';
import { Check, RotateCcw, Sun } from 'lucide-react';
import { energyForDay, localDay, withEnergyCheckIn, type DailySupportState, type EnergyLevel } from '@/launch/daily/dailySupport';
import type { useLaunchDailySupport } from '@/components/launch/quiet/LaunchDailySupport';
import { cn } from '@/lib/utils';

const choices: { value: EnergyLevel; label: string }[] = [
  { value: 'good', label: 'Good' },
  { value: 'steady', label: 'Steady' },
  { value: 'low', label: 'Running low' },
];

/** Optional, private daily note. It never changes commitments or reminders. */
export function HomeEnergyCheckIn({ state, update, now, error }: ReturnType<typeof useLaunchDailySupport>) {
  const [open, setOpen] = React.useState(false);
  const [previous, setPrevious] = React.useState<DailySupportState | null>(null);
  const day = localDay(now);
  const saved = energyForDay(state, now);
  React.useEffect(() => { setOpen(false); setPrevious(null); }, [day]);

  const choose = (value: EnergyLevel) => {
    if (update(withEnergyCheckIn(state, value, now))) {
      setPrevious(state);
      setOpen(false);
    }
  };
  const undo = () => {
    if (previous && update(previous)) setPrevious(null);
  };
  const savedLabel = choices.find(choice => choice.value === saved)?.label;

  return (
    <section aria-label="Energy check-in" className="launch-card launch-accent-people launch-home-energy rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-3 text-xl font-semibold tracking-tight text-launch-ink-deep"><span className="launch-badge"><Sun className="h-5 w-5" aria-hidden /></span>Energy check-in</h2>
        <span className="rounded-full bg-launch-cream px-3 py-1 text-sm font-semibold text-launch-ink">Optional</span>
      </div>
      {!open && (
        <div className="mt-4">
          {savedLabel && <p className="text-base text-launch-ink-deep/80">Today: <span className="font-semibold">{savedLabel}</span></p>}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setOpen(true)} aria-expanded={open}
              className="inline-flex min-h-[56px] items-center justify-center rounded-xl border border-launch-teal/45 px-5 font-semibold text-launch-ink hover:bg-launch-cream">
              {saved ? 'Change' : 'Check in'}
            </button>
            {previous && <button type="button" onClick={undo}
              className="inline-flex min-h-[56px] items-center gap-2 rounded-xl px-4 font-semibold text-launch-ink hover:bg-launch-teal/10">
              <RotateCcw className="h-4 w-4" aria-hidden /> Undo
            </button>}
          </div>
        </div>
      )}
      {open && (
        <div className="mt-4">
          <p className="text-base text-launch-ink-deep/80">How is your energy right now?</p>
          <div role="group" aria-label="Your energy right now" className="mt-3 grid grid-cols-1 gap-2 min-[420px]:grid-cols-3">
            {choices.map(choice => (
              <button key={choice.value} type="button" aria-pressed={saved === choice.value} onClick={() => choose(choice.value)}
                className={cn('flex min-h-[56px] items-center justify-center gap-1 rounded-xl border px-2 py-3 text-base font-semibold', `launch-energy-${choice.value}`,
                  saved === choice.value ? 'border-launch-teal bg-launch-teal/10 text-launch-ink-deep' : 'border-launch-gold/30 text-launch-ink-deep hover:bg-launch-cream')}>
                {saved === choice.value && <Check className="h-4 w-4" aria-hidden />} {choice.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setOpen(false)} className="mt-2 min-h-[56px] rounded-xl px-3 font-semibold text-launch-ink hover:bg-launch-teal/10">Not now</button>
        </div>
      )}
      <p role="status" aria-live="polite" className="mt-3 text-sm leading-relaxed text-launch-ink-deep/65">
        {error ? 'This device could not save your choice. Please try again.' : saved ? 'Saved for you on this device. Your diary and reminders stay unchanged.' : 'Only you see this. Your diary and reminders stay unchanged.'}
      </p>
    </section>
  );
}
