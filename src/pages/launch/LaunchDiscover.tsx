import React, { useState } from 'react';
import rhythmIllustration from '@/assets/rhythm-follow-through.png.asset.json';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowDown, CalendarDays, Bell } from 'lucide-react';
import {
  buildBaseline,
  buildDiscoveryExample,
  DISCOVERY_PATHS,
  DISCOVERY_FOCUS,
  DISCOVERY_SLIPS,
  clearDiscovery,
  emptyDiscoveryDraft,
  readDiscoveryDraft,
  saveDiscovery,
  saveDiscoveryDraft,
  type DiscoveryDraft,
} from '@/launch/onboarding/discovery';
import { planFromSearch, saveStartPlan } from '@/launch/onboarding/startPlan';

const QUESTIONS = ['What brings you to MyRhythm?', 'When do you usually have most energy?', 'What slips most often?'];

function Choice({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="launch-card flex min-h-14 w-full items-center justify-between px-5 py-3 text-left font-worksans text-base font-semibold text-launch-ink-deep transition hover:border-brand-orange-500">
      <span>{label}</span>
    </button>
  );
}

export default function LaunchDiscover() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const plan = planFromSearch(`?${searchParams}`);
  const [draft, setDraft] = useState<DiscoveryDraft>(() => readDiscoveryDraft());
  const { step, path, focus, slip } = draft;

  const updateDraft = (next: DiscoveryDraft) => {
    saveDiscoveryDraft(next);
    setDraft(next);
  };
  const goBack = () => {
    if (step === 0) navigate('/launch/landingpage');
    else updateDraft({ ...draft, step: (step - 1) as DiscoveryDraft['step'] });
  };
  const startOver = () => {
    clearDiscovery();
    setDraft(emptyDiscoveryDraft());
  };

  const discoveryParams = new URLSearchParams(searchParams);
  discoveryParams.set('plan', plan);
  const returnTo = `/launch/discover?${discoveryParams.toString()}`;
  const privacyLink = `/privacy-policy?returnTo=${encodeURIComponent(returnTo)}`;

  const done = step === 3 && path && focus && slip;
  const baseline = done ? buildBaseline({ path, focus, slip }) : null;
  const example = done ? buildDiscoveryExample({ path, focus, slip }) : null;

  return (
    <main className="launch-theme min-h-[100dvh] bg-launch-paper px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-between gap-3">
          <button onClick={goBack} className="flex min-h-11 items-center gap-1 font-worksans text-sm font-semibold text-launch-ink" aria-label="Back">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="flex items-center gap-3">
            <span className="font-worksans text-sm text-launch-ink/70">{step < 3 ? `Question ${step + 1} of 3` : 'Your rhythm'}</span>
            <button type="button" onClick={startOver} className="min-h-14 px-1 font-worksans text-sm font-semibold text-launch-ink underline underline-offset-4">Start over</button>
          </div>
        </div>

        {!baseline && (
          <>
            <h1 className="font-serif text-3xl text-launch-ink-deep">{QUESTIONS[step]}</h1>
            <p className="mt-2 font-worksans text-base text-launch-ink">Three quick taps, then see your rhythm. No account, card or private conversation needed.</p>
            <div className="mt-6 space-y-3">
              {step === 0 && DISCOVERY_PATHS.map(p => <Choice key={p.id} label={p.label} onClick={() => updateDraft({ ...draft, path: p.id, step: 1 })} />)}
              {step === 1 && DISCOVERY_FOCUS.map(f => <Choice key={f.id} label={f.label} onClick={() => updateDraft({ ...draft, focus: f.id, step: 2 })} />)}
              {step === 2 && DISCOVERY_SLIPS.map(s => <Choice key={s.id} label={s.label} onClick={() => updateDraft({ ...draft, slip: s.id, step: 3 })} />)}
            </div>
          </>
        )}

        {baseline && (
          <>
            <h1 className="font-serif text-3xl text-launch-ink-deep">Remember what was agreed. Know what to do next.</h1>
            <p className="mt-2 font-worksans text-base text-launch-ink">MyRhythm keeps the conversation, next step and reminder together. You stay in control.</p>
            {example && (
              <section aria-label="A conversation becomes a reminder" className="launch-card launch-accent-time mt-5 overflow-hidden p-5">
                <p className="font-worksans text-sm font-semibold text-launch-ink">Made-up example</p>
                <p className="mt-2 font-serif text-xl leading-snug text-launch-ink-deep">“{example.quote}”</p>
                <img src={rhythmIllustration.url} alt="Conversation, diary, reminder." width={2160} height={720} className="mx-auto mt-3 h-auto w-full max-w-xs" />
                <div className="my-3 flex items-center justify-center gap-2 font-worksans text-sm text-launch-ink"><ArrowDown className="h-4 w-4" aria-hidden="true" />With MyRhythm</div>
                <div className="rounded-lg border border-launch-teal/30 bg-launch-teal/5 p-4 font-worksans text-base text-launch-ink-deep">
                  <p className="font-semibold">{example.step}</p>
                  <p className="mt-3 flex items-center gap-2"><CalendarDays className="h-5 w-5 shrink-0 text-launch-teal" aria-hidden="true" />Friday, {example.time} · suggested</p>
                  <p className="mt-2 flex items-center gap-2"><Bell className="h-5 w-5 shrink-0 text-launch-teal" aria-hidden="true" />Reminder 10 minutes before</p>
                </div>
                <p className="mt-3 font-worksans text-sm leading-relaxed text-launch-ink">Example only. Nothing is added or sent.</p>
              </section>
            )}
            <p className="mt-4 font-worksans text-base text-launch-ink">{plan === 'member' ? 'Founding Member: £10 a month for life, first payment at the card step.' : '£0 today. Free for 14 days, then £10 a month. Cancel any time in Profile.'}</p>
            <button
              onClick={() => { saveDiscovery({ path: path!, focus: focus!, slip: slip! }); saveStartPlan(plan); navigate(`/launch/register?userType=${path}&plan=${plan}&from=discover`); }}
              className="mt-3 min-h-14 w-full rounded-md bg-brand-orange-500 px-5 font-worksans text-base font-bold text-white hover:bg-brand-orange-600"
            >
              {plan === 'member' ? 'Join as Founding Member' : 'Start my free trial'}
            </button>
            <p className="mt-2 text-center font-worksans text-sm text-launch-ink">Next: create your account, then add your card.</p>
            <details className="launch-card launch-accent-done mt-4 px-5">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 font-worksans text-base font-semibold text-launch-ink-deep">Read your blueprint <span aria-hidden="true">＋</span></summary>
              <section aria-label="How MyRhythm helps you" className="pb-5">
              <h2 className="font-worksans text-lg font-semibold text-launch-ink-deep">How MyRhythm helps you</h2>
              <dl className="mt-4 divide-y divide-launch-teal/15">
                {baseline.rows.map(row => (
                  <div key={row.id} className="py-4 first:pt-0 last:pb-0">
                    <dt className="font-worksans text-sm text-launch-ink">{row.label}</dt>
                    <dd className="mt-1 font-worksans text-base font-semibold text-launch-ink-deep">{row.answer}</dd>
                    <dd className="mt-2 font-worksans text-base leading-relaxed text-launch-ink">{row.help}</dd>
                  </div>
                ))}
              </dl>
              </section>
            </details>
            <p className="mt-4 font-worksans text-base leading-relaxed text-launch-ink">You can include people you trust. Sharing stays off unless you choose it.</p>
            <button onClick={() => navigate('/launch/signin')} className="mt-3 min-h-11 w-full font-worksans text-sm font-semibold text-launch-ink underline underline-offset-4">I already have an account</button>
            <Link to={privacyLink} className="flex min-h-14 items-center justify-center font-worksans text-base text-launch-teal underline">How your information is handled</Link>
          </>
        )}
      </div>
    </main>
  );
}
