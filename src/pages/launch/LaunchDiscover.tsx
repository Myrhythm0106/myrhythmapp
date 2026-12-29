import React, { useEffect, useRef, useState } from 'react';
import rhythmIllustration from '@/assets/rhythm-follow-through.png.asset.json';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Bell, Check } from 'lucide-react';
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
  discoveryChoicePage,
} from '@/launch/onboarding/discovery';
import { planFromSearch, saveStartPlan, firstChargeLabel, type StartPlan } from '@/launch/onboarding/startPlan';
import { LaunchConnectedPreview } from '@/components/launch/LaunchConnectedPreview';
import { usePractice, PRACTICE_TODAY, nextPracticeDay, practiceDayLabel, practiceDateLabel, practiceSource, type PracticeController } from '@/launch/onboarding/discoveryPractice';

const QUESTIONS = ['What brings you to MyRhythm?', 'When do you usually have most energy?', 'What slips most often?'];
const WHY = [
  'So the example you see next fits your life. It does not limit what you can use.',
  'So MyRhythm can suggest times that suit you. You always pick the final time.',
  'So the example shows the help that matters most to you.',
];

function Choice({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-pressed={selected} className="launch-card flex min-h-14 w-full items-center justify-between px-5 py-3 text-left font-worksans text-base font-semibold text-launch-ink-deep transition hover:border-brand-orange-500">
      <span>{label}</span>
      {selected && <Check className="h-5 w-5 shrink-0" aria-hidden="true" />}
    </button>
  );
}

type Example = ReturnType<typeof buildDiscoveryExample>;
/** Fictional reminder, saved in this browser only, shared with the connected preview. */
function SampleReminder({ example, practice }: { example: Example; practice: PracticeController }) {
  const { state: { task, before }, change, undo } = practice;
  const { done, time, date, owner } = task;
  const [picking, setPicking] = useState(false);
  const [chosenDate, setChosenDate] = useState(date);
  const [chosenTime, setChosenTime] = useState(time);
  const [notice, setNotice] = useState('');
  const openPicker = () => { setChosenDate(date); setChosenTime(time); setPicking(true); };
  const saveTime = (event: React.FormEvent) => {
    event.preventDefault();
    change({ date: chosenDate, time: chosenTime });
    setPicking(false);
    setNotice(`Moved to ${practiceDateLabel(chosenDate)} at ${chosenTime}.`);
  };
  const secondary = 'flex min-h-14 items-center rounded-md border px-4 text-launch-ink-deep';

  return (
    <section aria-label="A calendar alert and MyRhythm" className="mt-5">
      <p className="mb-3 font-worksans text-sm text-launch-ink">Made-up example. Tap the answers to try it.</p>
      <div className="grid gap-4 sm:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-xl border border-border bg-muted/60 p-3 font-worksans text-muted-foreground sm:p-5">
          <h2 className="text-base font-semibold">A calendar alert</h2>
          <p className="mt-2 flex items-center gap-2 sm:mt-5"><CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />{practiceDateLabel(date)}, {time}</p>
          <p className="mt-2 text-lg font-medium">{example.calendarTitle}</p>
        </div>
        <div className="launch-card launch-accent-time p-5 font-worksans">
          <h2 className="flex items-center gap-2 text-base font-semibold text-launch-teal"><Bell className="h-5 w-5" aria-hidden="true" />MyRhythm</h2>
          <figure aria-label="From your conversation to follow-through" className="my-3 rounded-lg border border-launch-teal/15 bg-launch-teal/5 px-2 pb-3">
            <img src={rhythmIllustration.url} alt="A conversation, a planned step and a reminder." width={2160} height={720} className="h-auto w-full rounded-lg" />
            <figcaption className="grid grid-cols-3 gap-2 text-center text-base font-semibold leading-snug">
              <span className="text-launch-ink">What was said</span>
              <span className="text-launch-ember">What's next</span>
              <span className="text-launch-teal">Follow-through</span>
            </figcaption>
          </figure>
          <p className="mt-2 text-base text-launch-ink">
            {done ? 'Done' : `${date === PRACTICE_TODAY || date === nextPracticeDay(PRACTICE_TODAY) ? `${practiceDayLabel(date)} · ` : ''}${practiceDateLabel(date)} · ${time}`}
          </p>
          <p className={`mt-2 text-xl font-semibold leading-snug text-launch-ink-deep ${done ? 'line-through opacity-70' : ''}`}>{example.purpose}</p>
          <p className="mt-1 text-base text-launch-ink">{practiceSource(example.spokeWith)}</p>
          {example.detail && <p className="mt-2 text-base leading-relaxed text-launch-ink">{example.detail}</p>}
          {example.youPickTime && !done && <p className="mt-2 text-base leading-relaxed text-launch-ink">A sample time. You pick the time that suits the day.</p>}
          {example.owners && (
            <p className="mt-2 flex flex-wrap items-center gap-x-3 text-base text-launch-ink">
              <span>Owner: <span className="font-semibold text-launch-ink-deep">{example.owners[owner]}</span></span>
              <button type="button" onClick={() => change({ owner: owner ? 0 : 1 })} className="min-h-11 font-semibold text-launch-teal underline underline-offset-4">Change owner</button>
            </p>
          )}
          {example.canWait && (
            <details className="mt-2 border-b border-launch-teal/20 pb-1">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-semibold text-launch-teal">These can wait ({example.canWait.length}) <span aria-hidden="true">＋</span></summary>
              <ul className="list-disc space-y-1 pb-3 pl-5 text-base leading-relaxed text-launch-ink">
                {example.canWait.map(item => <li key={item}>{item}</li>)}
              </ul>
            </details>
          )}
          <details className="mt-2 border-b border-launch-teal/20 pb-1">
            <summary aria-label="What was agreed?" className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-semibold text-launch-teal">What was agreed? <span aria-hidden="true">＋</span></summary>
            <div role="region" aria-label="Example agreement" className="pb-3">
              <p className="text-base leading-relaxed text-launch-ink">You spoke with {example.spokeWith} on Tuesday:</p>
              <blockquote className="mt-1 text-base leading-relaxed text-launch-ink-deep">“{example.spokenWords}”</blockquote>
              {example.ready && <p className="mt-2 text-base leading-relaxed text-launch-ink">{example.ready}</p>}
            </div>
          </details>
          {example.supporterView && (
            <details className="mt-2 border-b border-launch-teal/20 pb-1">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-2 text-base font-semibold text-launch-teal">What you see as a supporter <span aria-hidden="true">＋</span></summary>
              <ul className="list-disc space-y-1 pb-3 pl-5 text-base leading-relaxed text-launch-ink">
                {example.supporterView.map(item => <li key={item}>{item}</li>)}
              </ul>
            </details>
          )}

          {!done && !picking && (
            <div role="group" aria-label="Answer the example reminder" className="mt-4 flex flex-wrap gap-2 text-base font-semibold">
              <button type="button" onClick={() => { change({ done: true }); setNotice('Done. That step is closed.'); }} className="flex min-h-14 items-center gap-1 rounded-md bg-launch-ink px-4 text-primary-foreground"><Check className="h-4 w-4" aria-hidden="true" />Done</button>
              <button type="button" onClick={openPicker} className={`${secondary} border-launch-teal/30`}>Choose day and time</button>
              <button type="button" onClick={() => { const next = nextPracticeDay(date); change({ date: next }); setNotice(`Moved to ${practiceDateLabel(next)} at ${time}.`); }} className={`${secondary} border-border`}>{date === PRACTICE_TODAY ? 'Move to tomorrow' : 'Move a day ahead'}</button>
              <p className="w-full text-base font-normal text-launch-ink">Next day: {practiceDateLabel(nextPracticeDay(date))} at {time}.</p>
            </div>
          )}
          {picking && (
            <form aria-label="Choose day and time" onSubmit={saveTime} className="mt-4 space-y-3">
              <label className="block text-base font-semibold text-launch-ink-deep">Practice date
                <input type="date" required value={chosenDate} onChange={e => setChosenDate(e.target.value)} className="mt-1 min-h-14 w-full min-w-0 rounded-md border px-3" />
              </label>
              <label className="block text-base font-semibold text-launch-ink-deep">Practice time
                <input type="time" required value={chosenTime} onChange={e => setChosenTime(e.target.value)} className="mt-1 min-h-14 w-full min-w-0 rounded-md border px-3" />
              </label>
              <div className="flex flex-wrap gap-2">
                <button type="submit" className={`${secondary} border-launch-teal/30`}>Save time</button>
                <button type="button" onClick={() => setPicking(false)} className={`${secondary} border-border`}>Cancel</button>
              </div>
            </form>
          )}
          <p role="status" className="mt-3 flex min-h-11 flex-wrap items-center gap-x-3 text-base leading-relaxed text-launch-ink">
            {notice || (done ? 'Done. That step is closed.' : 'You choose when to take this step.')}
            {before && <button type="button" onClick={() => { undo(); setNotice('Your previous choice is restored.'); }} className="min-h-14 font-semibold text-launch-teal underline underline-offset-4">Undo</button>}
          </p>
        </div>
      </div>

      <div aria-label="Example Today" className="launch-card launch-accent-done mt-4 p-4 font-worksans">
        <h2 className="text-base font-semibold text-launch-ink-deep">Today</h2>
        <p className="mt-1 text-base text-launch-ink">Practice day: {practiceDateLabel(PRACTICE_TODAY)}.</p>
        {date === PRACTICE_TODAY ? <p className={`mt-2 text-base text-launch-ink-deep ${done ? 'line-through opacity-70' : ''}`}>{done ? 'Done · ' : ''}{time} · {example.purpose}</p> : <p className="mt-2 text-base text-launch-ink">No practice task for today.</p>}
      </div>
      {date !== PRACTICE_TODAY && <div aria-label="Example chosen day" className="launch-card launch-accent-time mt-3 p-4 font-worksans">
        <h2 className="text-base font-semibold text-launch-ink-deep">{practiceDayLabel(date)}</h2>
        <p className="mt-1 text-base text-launch-ink">{practiceDateLabel(date)}</p>
        <p className={`mt-2 text-base text-launch-ink-deep ${done ? 'line-through opacity-70' : ''}`}>{done ? 'Done · ' : ''}{time} · {example.purpose}</p>
      </div>}
      <p className="mt-3 font-worksans text-sm leading-relaxed text-launch-ink">Made-up example. Nothing is added or sent.</p>
    </section>
  );
}

function DiscoveryPractice({ example, exampleKey }: { example: Example; exampleKey: string }) {
  const practice = usePractice(`discover:${exampleKey}`, example.time);
  return <>
    <div className="mt-5"><LaunchConnectedPreview example={example} practice={practice} compact /></div>
    <details open={practice.state.task.reminderOpen} onToggle={e => practice.showReminder(e.currentTarget.open)} className="mt-4 rounded-lg border border-launch-gold/30 bg-white px-4">
      <summary className="flex min-h-14 cursor-pointer items-center font-worksans text-base font-semibold text-launch-teal">Try your reminder</summary>
      <SampleReminder example={example} practice={practice} />
    </details>
    <p role="status" className="mt-3 font-worksans text-base text-launch-ink">{practice.saved === false ? 'Practice saving is unavailable in this browser. Keep this page open to keep your changes. Nothing is added to your diary or sent.' : practice.saved === true ? 'Saved in this browser for practice only. Nothing is added to your diary or sent.' : 'Practice only. Nothing is added to your diary or sent.'}</p>
  </>;
}

export default function LaunchDiscover() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  // A plain Get Started is always the free 14 days; only an offer in the address selects Founding Member.
  const plan = planFromSearch(`?${searchParams}`, false);
  const [draft, setDraft] = useState<DiscoveryDraft>(() => readDiscoveryDraft());
  const [notice, setNotice] = useState('');
  const { step, path, focus, slip } = draft;
  const headingRef = useRef<HTMLHeadingElement>(null);
  const choices = step === 0 ? DISCOVERY_PATHS : step === 1 ? DISCOVERY_FOCUS : DISCOVERY_SLIPS;
  const batch = discoveryChoicePage<{ id: string; label: string }>(choices, Number(searchParams.get('choices') || 0));
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step, batch.page]);
  const setChoicePage = (page: number) => setSearchParams(prev => {
    const next = new URLSearchParams(prev);
    if (page === 0) next.delete('choices'); else next.set('choices', String(page));
    return next;
  }, { replace: true });

  const updateDraft = (next: DiscoveryDraft) => {
    setChoicePage(0);
    saveDiscoveryDraft(next);
    setDraft(next);
    setNotice('');
  };
  const goBack = () => {
    if (step === 0) navigate('/launch/landingpage');
    else {
      updateDraft({ ...draft, step: (step - 1) as DiscoveryDraft['step'] });
      const previousChoices = step === 1 ? DISCOVERY_PATHS : step === 2 ? DISCOVERY_FOCUS : DISCOVERY_SLIPS;
      const chosen = step === 1 ? path : step === 2 ? focus : slip;
      setChoicePage(Math.floor(Math.max(0, previousChoices.findIndex(choice => choice.id === chosen)) / 3));
    }
  };
  const startOver = () => {
    setChoicePage(0);
    clearDiscovery();
    setDraft(emptyDiscoveryDraft());
    setNotice('Started again. Your answers are cleared.');
    window.scrollTo({ top: 0 });
  };
  const choosePlan = (next: StartPlan) => setSearchParams(prev => {
    const params = new URLSearchParams(prev);
    params.delete('intent');
    params.delete('start');
    params.set('plan', next);
    return params;
  }, { replace: true });

  const discoveryParams = new URLSearchParams(searchParams);
  discoveryParams.set('plan', plan);
  const returnTo = `/launch/discover?${discoveryParams.toString()}`;
  const privacyLink = `/privacy-policy?returnTo=${encodeURIComponent(returnTo)}`;

  const done = step === 3 && path && focus && slip;
  const baseline = done ? buildBaseline({ path, focus, slip }) : null;
  const example = done ? buildDiscoveryExample({ path, focus, slip }) : null;
  const offers: { id: StartPlan; title: string; body: string }[] = [
    { id: 'trial', title: 'Free for 14 days', body: `£0 today. Start today and the first charge is ${firstChargeLabel('trial')}: £10, then £10 a month. Cancel before then and pay nothing.` },
    { id: 'member', title: 'Founding Member', body: '£10 a month for life while you remain a member. First charge: today, £10, at the card step.' },
  ];

  return (
    <main className="launch-theme launch-first-use min-h-[100dvh] bg-launch-paper px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className={`mx-auto ${done ? 'max-w-2xl' : 'max-w-md'}`}>
        <div className="mb-6 flex items-center justify-between gap-3">
          <button onClick={goBack} className="flex min-h-11 items-center gap-1 font-worksans text-sm font-semibold text-launch-ink" aria-label="Back">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="flex items-center gap-3">
            <span className="font-worksans text-sm text-launch-ink/70">{step < 3 ? `Question ${step + 1} of 3` : 'Your rhythm'}</span>
            <button type="button" onClick={startOver} className="min-h-14 px-1 font-worksans text-sm font-semibold text-launch-ink underline underline-offset-4">Start over</button>
          </div>
        </div>
        <p role="status" className={notice ? 'launch-card launch-accent-done mb-4 p-3 font-worksans text-base text-launch-ink-deep' : 'sr-only'}>{notice}</p>

        {!baseline && (
          <>
            {step === 0 && (
              <p className="mb-4 font-worksans text-base leading-relaxed text-launch-ink">Three quick questions, about a minute. Then a made-up example shows how MyRhythm helps with what you chose. No account, card or private details needed.</p>
            )}
            <h1 ref={headingRef} tabIndex={-1} className="font-serif text-3xl text-launch-ink-deep">{QUESTIONS[step]}</h1>
            {batch.total > 1 && <p className="mt-3 text-base leading-relaxed text-launch-ink">Choose what fits, or see more choices below.</p>}
            <div className="mt-5 space-y-3" role="group" aria-label="Your answer">
              {batch.choices.map(choice => <Choice key={choice.id} label={choice.label} selected={choice.id === (step === 0 ? path : step === 1 ? focus : slip)} onClick={() => {
                const field = step === 0 ? 'path' : step === 1 ? 'focus' : 'slip';
                updateDraft({ ...draft, [field]: choice.id, step: (step + 1) as DiscoveryDraft['step'] });
              }} />)}
            </div>
            {batch.total > 1 && <div className="mt-3 flex flex-wrap items-center justify-between gap-2" aria-label="More answer choices">
              <p role="status" className="text-base text-launch-ink">Choices {batch.page * 3 + 1} to {Math.min(choices.length, batch.page * 3 + 3)} of {choices.length}</p>
              <div className="flex flex-wrap gap-3">
                {batch.page > 0 && <button type="button" onClick={() => setChoicePage(batch.page - 1)} className="min-h-11 text-base font-semibold text-launch-ink underline">Previous choices</button>}
                {batch.page < batch.total - 1 && <button type="button" onClick={() => setChoicePage(batch.page + 1)} className="min-h-11 text-base font-semibold text-launch-ink underline">More choices</button>}
              </div>
            </div>}
            <details key={step} className="mt-4">
              <summary className="flex min-h-14 cursor-pointer items-center font-worksans text-base font-semibold text-launch-teal underline underline-offset-4">Why we ask</summary>
              <p className="pb-2 font-worksans text-base leading-relaxed text-launch-ink">{WHY[step]}</p>
            </details>
            <p className="mt-2 font-worksans text-base text-launch-ink">Choose what fits best today. You can change it later.</p>
          </>
        )}

        {baseline && (
          <>
            <h1 ref={headingRef} tabIndex={-1} className="font-serif text-3xl text-launch-ink-deep">Try one conversation</h1>
            <p className="mt-2 font-worksans text-base leading-relaxed text-launch-ink">See what was said, choose a next step and follow through to done. This is a made-up example, not a real recording.</p>
            {example && <DiscoveryPractice key={`${path}-${focus}-${slip}`} example={example} exampleKey={`${path}-${focus}-${slip}`} />}

            <fieldset className="mt-6">
              <legend className="mb-2 font-worksans text-base font-semibold text-launch-ink-deep">How you start</legend>
              <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="How you start">
                {offers.map(o => (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={plan === o.id}
                    onClick={() => choosePlan(o.id)}
                    className={`min-h-14 w-full rounded-lg border-2 p-3 text-left font-worksans transition-colors ${plan === o.id ? 'border-brand-orange-500 bg-white' : 'border-border bg-white/60'}`}
                  >
                    <span className="flex items-center gap-2 text-base font-semibold text-launch-ink-deep">
                      <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${plan === o.id ? 'border-brand-orange-500' : 'border-launch-ink/40'}`}>{plan === o.id && <span className="h-2.5 w-2.5 rounded-full bg-brand-orange-500" />}</span>
                      {o.title}
                    </span>
                    <span className="mt-1 block text-base leading-relaxed text-launch-ink">{o.body}</span>
                  </button>
                ))}
              </div>
              <p className="mt-2 font-worksans text-sm leading-relaxed text-launch-ink">Prices are in pounds sterling (GBP). A card is needed for both. Cancel any time in Profile.</p>
            </fieldset>
            <button
              onClick={() => { saveDiscovery({ path: path!, focus: focus!, slip: slip! }); saveStartPlan(plan); navigate(`/launch/register?userType=${path}&plan=${plan}&from=discover`); }}
              className="mt-3 min-h-14 w-full rounded-md bg-brand-orange-500 px-5 font-worksans text-base font-bold text-white hover:bg-brand-orange-600"
            >
              {plan === 'member' ? 'Join as Founding Member' : 'Start my free trial'}
            </button>
            <p className="mt-2 text-center font-worksans text-sm text-launch-ink">Next: create your account, then add your card.</p>
            <details className="launch-card launch-accent-done mt-4 px-5">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-3 font-worksans text-base font-semibold text-launch-ink-deep">What your answers mean <span aria-hidden="true">＋</span></summary>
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
