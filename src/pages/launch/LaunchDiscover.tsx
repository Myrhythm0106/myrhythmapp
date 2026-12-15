import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import type { PathId } from '@/launch/onboarding/assessmentPaths';
import type { FocusWindow } from '@/launch/onboarding/welcomeSettings';
import { buildBaseline, saveDiscovery, type Slip } from '@/launch/onboarding/discovery';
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
  const [sampleScheduled, setSampleScheduled] = useState(false);
  const [step, setStep] = useState(0);
  const [path, setPath] = useState<PathId | null>(null);
  const [focus, setFocus] = useState<FocusWindow | null>(null);
  const [slip, setSlip] = useState<Slip | null>(null);

  const done = step === 3 && path && focus && slip;
  const baseline = done ? buildBaseline({ path, focus, slip }) : null;

  return (
    <main className="launch-theme min-h-[100dvh] bg-launch-paper px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <button onClick={() => (step === 0 ? navigate('/launch/landingpage') : setStep(step - 1))} className="flex min-h-11 items-center gap-1 font-worksans text-sm font-semibold text-launch-ink" aria-label="Back">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <span className="font-worksans text-sm text-launch-ink/70">{step < 3 ? `Question ${step + 1} of 3` : 'Your rhythm'}</span>
        </div>

        {!baseline && (
          <>
            <h1 className="font-serif text-3xl text-launch-ink-deep">{QUESTIONS[step]}</h1>
            <p className="mt-2 font-worksans text-base text-launch-ink">Three quick taps, then try a sample. No account, card or private conversation needed.</p>
            <div className="mt-6 space-y-3">
              {step === 0 && PATHS.map(p => <Choice key={p.id} label={p.label} onClick={() => { setPath(p.id); setStep(1); }} />)}
              {step === 1 && FOCUS.map(f => <Choice key={f.id} label={f.label} onClick={() => { setFocus(f.id); setStep(2); }} />)}
              {step === 2 && SLIPS.map(s => <Choice key={s.id} label={s.label} onClick={() => { setSlip(s.id); setStep(3); }} />)}
            </div>
          </>
        )}

        {baseline && (
          <>
            <h1 className="font-serif text-3xl text-launch-ink-deep">Your rhythm</h1>
            <section aria-label="Sample conversation preview" className="launch-card launch-accent-act mt-5 p-5 font-worksans text-base text-launch-ink">
              <p className="font-semibold text-launch-ink-deep">Try a sample conversation</p>
              <p className="mt-2">Fictional example, spoken on Wednesday 3 June 2026:</p>
              <blockquote className="mt-3 border-l-2 border-launch-gold pl-3">“Call the clinic on Friday.”</blockquote>
              <dl className="mt-4 space-y-2">
                <div><dt className="font-semibold">Action</dt><dd>Call the clinic</dd></div>
                <div><dt className="font-semibold">Date</dt><dd>Friday 5 June 2026</dd></div>
                <div><dt className="font-semibold">Suggested time</dt><dd>{focus === 'morning' ? '09:00' : focus === 'afternoon' ? '13:00' : '16:00'}, based on your answer, not spoken in the conversation.</dd></div>
                <div><dt className="font-semibold">Reminder</dt><dd>10 minutes before, if you choose to schedule it.</dd></div>
              </dl>
              <button onClick={() => setSampleScheduled(!sampleScheduled)} className="mt-4 min-h-14 w-full rounded-md bg-brand-orange-500 px-4 py-3 font-semibold text-white hover:bg-brand-orange-600">{sampleScheduled ? 'Undo sample' : 'Try sample scheduling'}</button>
              {sampleScheduled && <div role="status" className="launch-accent-time launch-card mt-3 p-3"><p className="font-semibold">Sample diary entry</p><p>Call the clinic · Friday 5 June · {focus === 'morning' ? '09:00' : focus === 'afternoon' ? '13:00' : '16:00'}</p><p>Sample reminder: {focus === 'morning' ? '08:50' : focus === 'afternoon' ? '12:50' : '15:50'}</p></div>}
              <p className="mt-3">Preview only. Nothing enters a real diary, no reminder is sent, and no audio is recorded or uploaded.</p>
            </section>
            <div className="launch-card launch-accent-time mt-5 p-5">
              <p className="font-worksans text-sm text-launch-ink">Your best time</p>
              <p className="mt-1 font-serif text-2xl text-launch-ink-deep">{baseline.window}</p>
            </div>
            <div className="launch-card launch-accent-done mt-4 p-5">
              <p className="font-worksans text-base font-semibold text-launch-ink-deep">How MyRhythm helps you</p>
              <ul className="mt-3 space-y-3">
                {baseline.priorities.map(line => (
                  <li key={line} className="flex gap-3 font-worksans text-base text-launch-ink">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-launch-teal" />{line}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 font-worksans text-base text-launch-ink">{plan === 'member' ? 'Your Founding Member choice is selected. £10 a month for life while you remain a member, with your first payment at the card step.' : 'Next, keep your rhythm with an account. Your first 14 days are free, then £10 a month until you cancel. A card is needed. There is no charge on day seven.'}</p>
            <p className="mt-2 font-worksans text-base text-launch-ink">Cancel through Profile → My membership → Manage payment in Stripe. Cancel before your trial ends to pay nothing.</p>
            <button
              onClick={() => { saveDiscovery({ path: path!, focus: focus!, slip: slip! }); saveStartPlan(plan); navigate(`/launch/register?userType=${path}&plan=${plan}`); }}
              className="mt-4 min-h-14 w-full rounded-md bg-brand-orange-500 px-5 font-worksans text-base font-bold text-white hover:bg-brand-orange-600"
            >
              Keep my rhythm
            </button>
            <button onClick={() => navigate('/launch/signin')} className="mt-3 min-h-11 w-full font-worksans text-sm font-semibold text-launch-ink underline underline-offset-4">I already have an account</button>
            <Link to="/privacy-policy" className="flex min-h-14 items-center justify-center font-worksans text-base text-launch-teal underline">How your information is handled</Link>
          </>
        )}
      </div>
    </main>
  );
}
