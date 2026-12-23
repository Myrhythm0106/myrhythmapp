import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import type { PathId } from '@/launch/onboarding/assessmentPaths';
import type { FocusWindow } from '@/launch/onboarding/welcomeSettings';
import {
  buildBaseline,
  clearDiscovery,
  emptyDiscoveryDraft,
  readDiscoveryDraft,
  saveDiscovery,
  saveDiscoveryDraft,
  type DiscoveryDraft,
  type Slip,
} from '@/launch/onboarding/discovery';
import { planFromSearch, saveStartPlan } from '@/launch/onboarding/startPlan';

const PATHS: { id: PathId; label: string }[] = [
  { id: 'brain-injury', label: 'Rebuilding after a brain injury' },
  { id: 'return-to-work', label: 'Returning to work' },
  { id: 'executive', label: 'A busy working life' },
  { id: 'adhd', label: 'ADHD or a busy mind' },
  { id: 'everyday', label: 'Stressed or overwhelmed' },
  { id: 'student', label: "I'm studying or learning" },
  { id: 'caregiver', label: 'Supporting someone' },
];
const FOCUS: { id: FocusWindow; label: string }[] = [
  { id: 'morning', label: 'Morning' }, { id: 'afternoon', label: 'Afternoon' }, { id: 'evening', label: 'Evening' },
];
const SLIPS: { id: Slip; label: string }[] = [
  { id: 'what-was-said', label: 'What was said in conversations' },
  { id: 'appointments', label: 'Appointments and times' },
  { id: 'half-done', label: 'Things I started but did not finish' },
];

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
              {step === 0 && PATHS.map(p => <Choice key={p.id} label={p.label} onClick={() => updateDraft({ ...draft, path: p.id, step: 1 })} />)}
              {step === 1 && FOCUS.map(f => <Choice key={f.id} label={f.label} onClick={() => updateDraft({ ...draft, focus: f.id, step: 2 })} />)}
              {step === 2 && SLIPS.map(s => <Choice key={s.id} label={s.label} onClick={() => updateDraft({ ...draft, slip: s.id, step: 3 })} />)}
            </div>
          </>
        )}

        {baseline && (
          <>
            <h1 className="font-serif text-3xl text-launch-ink-deep">Your rhythm blueprint</h1>
            <p className="mt-2 font-worksans text-base text-launch-ink">Built from your three answers. It comes with you into your account.</p>
            <div className="launch-card launch-accent-time mt-5 p-5">
              <p className="font-worksans text-sm text-launch-ink">Your best time</p>
              <p className="mt-1 font-serif text-2xl text-launch-ink-deep">{baseline.window}</p>
            </div>
            <div className="launch-card launch-accent-done mt-4 p-5">
              <p className="font-worksans text-base font-semibold text-launch-ink-deep">Your three daily anchors</p>
              <ul className="mt-3 space-y-3">
                {baseline.priorities.map(line => (
                  <li key={line} className="flex gap-3 font-worksans text-base text-launch-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-launch-teal" />{line}
                  </li>
                ))}
              </ul>
            </div>
            <section aria-label="How it works" className="launch-card launch-accent-act mt-4 p-5 font-worksans text-base text-launch-ink">
              <p className="font-semibold text-launch-ink-deep">How it works, with a made-up example</p>
              <ol className="mt-3 space-y-2">
                <li><span className="font-semibold">Said:</span> “Call the clinic on Friday.”</li>
                <li><span className="font-semibold">Planned:</span> Friday, {focus === 'morning' ? '09:00' : focus === 'afternoon' ? '13:00' : '16:00'}, in your best time</li>
                <li><span className="font-semibold">Reminded:</span> a gentle nudge 10 minutes before</li>
              </ol>
              <p className="mt-3 text-sm text-launch-ink/80">Sample only. Nothing is recorded or saved.</p>
            </section>
            <p className="mt-5 font-worksans text-base text-launch-ink">{plan === 'member' ? 'Founding Member: £10 a month for life, first payment at the card step.' : '£0 today. Free for 14 days, then £10 a month. Cancel any time in Profile.'}</p>
            <button
              onClick={() => { saveDiscovery({ path: path!, focus: focus!, slip: slip! }); saveStartPlan(plan); navigate(`/launch/register?userType=${path}&plan=${plan}&from=discover`); }}
              className="mt-4 min-h-14 w-full rounded-md bg-brand-orange-500 px-5 font-worksans text-base font-bold text-white hover:bg-brand-orange-600"
            >
              {plan === 'member' ? 'Keep my rhythm and join' : 'Keep my rhythm, free for 14 days'}
            </button>
            <button onClick={() => navigate('/launch/signin')} className="mt-3 min-h-11 w-full font-worksans text-sm font-semibold text-launch-ink underline underline-offset-4">I already have an account</button>
            <Link to={privacyLink} className="flex min-h-14 items-center justify-center font-worksans text-base text-launch-teal underline">How your information is handled</Link>
          </>
        )}
      </div>
    </main>
  );
}
