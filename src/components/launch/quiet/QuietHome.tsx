import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { addDays, format, isSameDay, startOfWeek, endOfWeek, min as minDate, max as maxDate } from 'date-fns';
import { ChevronLeft, ChevronRight, Mic, CalendarDays, CalendarPlus, Users, Clock, Sun, Moon, Sunset, ListChecks, TrendingUp, Leaf, Compass, Inbox } from 'lucide-react';
import { toast } from 'sonner';
import { useDemoOrLive } from '@/contexts/DemoModeContext';
import { useFirstSession } from '@/launch/onboarding/useFirstSession';
import { FirstSessionCard } from './FirstSessionCard';
import { TierSwitcherPill } from './TierSwitcherPill';
import { usePersona } from '@/launch/persona/usePersona';
import { getPersonaCopy } from '@/launch/persona/copy';
import { useSubject } from '@/launch/persona/SubjectContext';
import { useStage } from '@/launch/stage/useStage';
import { QuietHomePause } from './QuietHomePause';
import { useDisplayName } from '@/launch/profile/useDisplayName';
import { useLaunchStartingStyle } from '@/launch/onboarding/useLaunchStartingStyle';
import { useAuth } from '@/hooks/useAuth';
import { LaunchDailySupport, useLaunchDailySupport } from './LaunchDailySupport';
import { HomePaceControls, HomePaceDetails } from './HomePaceControls';
import { pacePriorities } from '@/launch/daily/dailySupport';
import { useLaunchCalendarEvents, type LaunchCalendarEvent } from '@/hooks/useLaunchCalendarEvents';
import { useLaunchPriorityHighlights, useLaunchSavedVision } from '@/hooks/useLaunchFocusDisplay';
import { pickTopThree, MAX_TOP } from '@/launch/today/topThree';
import { getHomeMode, setHomeMode, type HomeMode } from '@/launch/today/homePrefs';
import { savedPeakHours } from '@/launch/scheduling/suggestSlots';
import { getDailyEntry } from '@/data/iChoose365';
import { supabase } from '@/integrations/supabase/client';
import { StillOpenList } from '@/launch/reminders/StillOpenList';
import { HomePriorities } from '../home/HomePriorities';
import { HomeNextLine } from '../home/HomeNextLine';
import { HomeStatusLine } from '../home/HomeStatusLine';
import { HomeWeekStrip } from '../home/HomeWeekStrip';
import { HomeDayReview } from '../home/HomeDayReview';
import { HomeMoreToday, type MoreItem } from '../home/HomeMoreToday';
import { PriorityDetailSheet } from '../home/PriorityDetailSheet';
import { cn } from '@/lib/utils';
import { getResumeStep } from '@/launch/onboarding/resumePoint';
import { ResumeSetupCard } from './ResumeSetupCard';
import { FirstLoopCard } from '@/components/launch/firstLoop/FirstLoopCard';
import { LaunchInduction } from '@/components/launch/induction/LaunchInduction';
import { useInduction } from '@/launch/onboarding/useInduction';
import { VisionInvitation } from '@/components/launch/vision/VisionInvitation';
import { shouldOfferVision } from '@/launch/vision/actionVision';

function timeBucket(): 'morning' | 'afternoon' | 'evening' {
  const h = new Date().getHours();
  return h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
}

/** Home: my priorities, calm on the surface, detail on tap. */
export function QuietHome() {
  const navigate = useNavigate();
  const { fixtures } = useDemoOrLive();
  const { persona, isCaregiver } = usePersona();
  const { subject, supportedName } = useSubject();
  const { isPause } = useStage();
  const firstSession = useFirstSession();
  const starting = useLaunchStartingStyle();
  const { user } = useAuth();
  const dailySupport = useLaunchDailySupport(user?.id);
  const starred = useLaunchPriorityHighlights();
  const vision = useLaunchSavedVision();

  const today = React.useMemo(() => new Date(), []);
  React.useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get('postCheckout') === '1') toast.success(q.get('trial') === '1' ? "You're in. Your 14 free days have started." : "You're in. Your membership is active.");
  }, []);
  const rangeStart = React.useMemo(() => minDate([startOfWeek(today, { weekStartsOn: 1 }), addDays(today, -1)]), [today]);
  const rangeEnd = React.useMemo(() => maxDate([endOfWeek(today, { weekStartsOn: 1 }), addDays(today, 1)]), [today]);
  const { events, updateStatus, carryOver, addEvent, fetchEvents } = useLaunchCalendarEvents(rangeStart, rangeEnd);

  const [mode, setMode] = React.useState<HomeMode>(() => getHomeMode(user?.id));
  React.useEffect(() => { setMode(getHomeMode(user?.id)); }, [user?.id]);
  const [offset, setOffset] = React.useState<-1 | 0 | 1>(0);
  const [openItem, setOpenItem] = React.useState<LaunchCalendarEvent | null>(null);
  const [justDone, setJustDone] = React.useState<string[]>([]);
  const [waiting, setWaiting] = React.useState(0);
  const [resumeStep] = React.useState(() => getResumeStep());
  const induction = useInduction();
  const [circleCount, setCircleCount] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!user?.id) return;
    supabase.from('support_circle_members').select('id', { count: 'exact', head: true }).eq('user_id', user.id)
      .then(({ count }) => setCircleCount(count ?? 0));
  }, [user?.id]);

  React.useEffect(() => {
    if (!user?.id) return;
    supabase.from('extracted_actions').select('id', { count: 'exact', head: true })
      .eq('user_id', user.id).is('calendar_event_id', null).not('status', 'in', '(done,completed,declined,dismissed)')
      .then(({ count }) => setWaiting(count ?? 0));
  }, [user?.id]);

  const effectivePersona = isCaregiver && subject === 'supporting' ? 'recovery' : persona;
  const copy = getPersonaCopy(effectivePersona);
  const realName = useDisplayName(fixtures.name);
  const greetName = isCaregiver && subject === 'supporting' ? supportedName : realName;
  const greeting = copy.greeting[timeBucket()];
  const entry = React.useMemo(() => getDailyEntry(), []);
  const settlingIn = starting.style === null && !firstSession.loading && firstSession.isNewAccount;

  const todays = events.filter(e => isSameDay(e.date, today));
  const top = React.useMemo(() => {
    const picked = pickTopThree(todays, starred.ids, []);
    const ticked = todays.filter(e => justDone.includes(e.id) && e.status === 'done');
    return [...ticked, ...picked].slice(0, MAX_TOP);
  }, [todays, starred.ids, justDone]);
  const visibleTop = pacePriorities(top, dailySupport.pace);
  const topIds = visibleTop.map(e => e.id);
  const live = (list: LaunchCalendarEvent[]) => list.filter(e => e.status !== 'cancelled' && !e.requiresAcceptance);
  const todayLive = live(todays);
  const weekLive = live(events.filter(e => e.date >= startOfWeek(today, { weekStartsOn: 1 }) && e.date <= endOfWeek(today, { weekStartsOn: 1 })));
  const suggestions = todays.filter(e => e.requiresAcceptance).length;
  const peaks = savedPeakHours(user?.id);

  const moreItems: MoreItem[] = [];
  if (waiting) moreItems.push({ label: 'Promises waiting for a time', detail: `${waiting}`, to: '/launch/commit' });
  if (suggestions) moreItems.push({ label: 'Suggested by my Support Circle', detail: `${suggestions} to confirm`, to: '/launch/calendar?view=day' });
  if (peaks) moreItems.push({ label: 'My best focus time', detail: `${peaks[0]}–${peaks[peaks.length - 1]}`, to: '/launch/calendar?view=day' });

  const toggle = async (e: LaunchCalendarEvent) => {
    if (e.status === 'done') { await updateStatus(e.id, 'pending'); setJustDone(d => d.filter(id => id !== e.id)); return; }
    setJustDone(d => [...d, e.id]);
    await updateStatus(e.id, 'done');
    toast('Marked done in my diary', { action: { label: 'Undo', onClick: () => { void updateStatus(e.id, 'pending'); setJustDone(d => d.filter(id => id !== e.id)); } } });
  };

  const chooseMode = (m: HomeMode) => { setMode(m); setHomeMode(user?.id, m); };
  const focusDate = addDays(today, offset);

  if (isPause) return <QuietHomePause />;

  const now = new Date();
  const nextMeeting = todayLive
    .filter(e => e.status !== 'done' && e.time)
    .find(e => { const [h, m] = (e.time || '00:00').split(':').map(Number); return h * 60 + m >= now.getHours() * 60 + now.getMinutes(); });
  const weekDone = weekLive.filter(e => e.status === 'done').length;
  const followPct = weekLive.length ? Math.round((weekDone / weekLive.length) * 100) : 0;
  const card = 'launch-card rounded-3xl p-5 sm:p-6';
  const label = 'launch-accent-text flex items-center gap-2 text-base font-semibold';
  const hour = now.getHours();
  const DayIcon = hour < 12 ? Sun : hour < 18 ? Sunset : Moon;
  const todayDone = todayLive.filter(e => e.status === 'done').length;
  const todayOpen = todayLive.length - todayDone;
  const standing = !todayLive.length
    ? 'A clear day. You choose what goes in it.'
    : todayOpen === 0
      ? `All ${todayLive.length} done today. People can count on you.`
      : `${todayLive.length} ${todayLive.length === 1 ? 'thing' : 'things'} today, ${todayDone} done. You choose what comes first.`;
  const figures = [
    { a: 'time', n: todayOpen, l: 'Today', hint: todayOpen === 1 ? 'still open' : 'still open', to: '/launch/calendar?view=day' },
    { a: 'done', n: `${followPct}%`, l: 'Follow-through', hint: 'this week', to: '/launch/calendar?view=week' },
    { a: 'people', n: circleCount ?? 0, l: 'Circle', hint: circleCount === 1 ? 'person' : 'people', to: '/launch/support' },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      {offset === 0 && <LaunchInduction />}
      {offset === 0 && (induction.finished || !induction.visible) && <FirstLoopCard />}
      {resumeStep && firstSession.recorded && !induction.visible && <ResumeSetupCard step={resumeStep} />}

      <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="launch-card launch-sunrise rounded-3xl p-6 text-launch-ink-deep sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Yesterday" disabled={offset === -1} onClick={() => setOffset(offset === 1 ? 0 : -1)}
              className="flex h-14 w-14 items-center justify-center rounded-full text-launch-ink-deep/75 hover:bg-launch-teal/10 disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
            <p className="min-w-[10rem] text-center text-base text-launch-ink-deep/80">
              {offset === 0 ? format(today, 'EEEE d MMMM') : offset === -1 ? `Yesterday · ${format(focusDate, 'EEE d MMM')}` : `Tomorrow · ${format(focusDate, 'EEE d MMM')}`}
            </p>
            <button type="button" aria-label="Tomorrow" disabled={offset === 1} onClick={() => setOffset(offset === -1 ? 0 : 1)}
              className="flex h-14 w-14 items-center justify-center rounded-full text-launch-ink-deep/75 hover:bg-launch-teal/10 disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
          </div>
          {offset !== 0 ? (
            <button type="button" onClick={() => setOffset(0)} className="min-h-[44px] rounded-full border border-launch-gold/30 px-4 text-sm font-semibold">Back to today</button>
          ) : (
            <div role="group" aria-label="How I see my priorities" className="flex rounded-full border border-launch-gold/25 p-0.5">
              {(['dashboard', 'list'] as HomeMode[]).map(m => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => chooseMode(m)}
                  className={cn('min-h-[40px] rounded-full px-4 text-sm capitalize transition', mode === m ? 'bg-brand-orange-500 text-white' : 'text-launch-ink-deep/75')}>
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>
        <h1 className="mt-4 flex items-center gap-3 font-instrument text-4xl leading-tight sm:text-5xl">
          {offset === 0 && <span className="launch-accent-act launch-accent-soft flex h-12 w-12 shrink-0 items-center justify-center rounded-full"><DayIcon className="h-6 w-6" aria-hidden /></span>}
          {offset === 0 ? <>{greeting}{greetName ? `, ${greetName}` : ''}.</> : offset === -1 ? 'Looking back at yesterday.' : 'Getting ready for tomorrow.'}
        </h1>
        {offset === 0 && !(isCaregiver && subject === 'supporting') && (
          <p className="mt-2 text-base italic text-launch-ink-deep/75">Today I choose: {entry.statement}</p>
        )}
        {offset === 0 && (
          <>
          <p className="mt-3 text-lg font-medium text-launch-ink">{standing}</p>
          <nav aria-label="Today at a glance" className="mt-5 grid grid-cols-3 gap-3">
            {figures.map(f => (
              <button key={f.l} type="button" onClick={() => navigate(f.to)}
                aria-label={`${f.l}: ${f.n} ${f.hint}. Open details`}
                className={cn(`launch-accent-${f.a}`, 'launch-card min-h-[96px] rounded-2xl p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md sm:p-4')}>
                <span className="block text-sm font-semibold text-launch-ink-deep/80">{f.l}</span>
                <span className="launch-accent-text mt-1 block font-instrument text-4xl leading-none sm:text-5xl">{f.n}</span>
                <span className="mt-1 block text-sm text-launch-ink-deep/65">{f.hint}</span>
              </button>
            ))}
          </nav>
          </>
        )}
      </motion.header>

      {offset === 0 && user?.id && <div className={card}><HomePaceControls key={user.id} {...dailySupport} /></div>}

      {offset !== 0 && (
        <div className={card}>
          <HomeDayReview which={offset === -1 ? 'yesterday' : 'tomorrow'} date={focusDate}
            events={events.filter(e => isSameDay(e.date, focusDate))}
            onOpen={setOpenItem}
            onCarry={async e => { await carryOver(e); await fetchEvents(); toast('Carried into today'); }}
            onPrep={async e => {
              const h = Math.min(Math.max(new Date().getHours() + 1, 9), 20);
              await addEvent({ title: `Get ready: ${e.title}`, time: `${String(h).padStart(2, '0')}:00`, type: 'task', date: today, reminder_level: 'off' });
              await fetchEvents(); toast('Prep step added to today');
            }} />
        </div>
      )}

      {offset === 0 && (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <section aria-label="My priorities today" className={cn(card, 'launch-accent-act space-y-5')}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className={label}><ListChecks className="h-5 w-5" aria-hidden />{dailySupport.pace === 'one' ? 'One step is enough today' : 'My priorities today'}</h2>
              {visibleTop.length > 0 && <span className={cn('text-sm', visibleTop.some(t => t.status === 'done') ? 'font-semibold text-launch-ink' : 'text-launch-ink/60')}>{visibleTop.filter(t => t.status === 'done').length} of {visibleTop.length} done</span>}
            </div>
            {top.length === 0 ? (
              <div>
                <p className="flex items-center gap-2 text-base text-launch-ink"><Leaf className="h-5 w-5 shrink-0 text-launch-teal" aria-hidden />Nothing in my diary yet today. A clear day to plan as I choose.</p>
                <button type="button" onClick={() => navigate('/launch/calendar?view=day')}
                  className="mt-3 inline-flex min-h-[56px] items-center gap-2 rounded-2xl border border-launch-gold/45 px-5 font-semibold text-launch-ink hover:bg-launch-cream">
                  <CalendarPlus className="h-5 w-5" /> Plan my day
                </button>
              </div>
            ) : (
              <HomePriorities items={visibleTop} mode={mode} onToggle={e => void toggle(e)} onOpen={setOpenItem} />
            )}
            {dailySupport.pace !== 'one' && <HomeNextLine events={todays} excludeIds={topIds} onOpen={setOpenItem} />}
            <div className="grid grid-cols-1 gap-3 border-t border-launch-gold/20 pt-5 sm:flex sm:flex-wrap">
              <button type="button" onClick={() => navigate('/launch/memory?record=1')}
                className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-brand-orange-500 px-6 font-semibold text-primary-foreground hover:bg-brand-orange-600">
                <Mic className="h-5 w-5" /> Record a conversation
              </button>
              <button type="button" onClick={() => navigate('/launch/calendar?view=day')}
                className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-launch-gold/45 px-6 font-semibold text-launch-ink hover:bg-launch-cream">
                <CalendarDays className="h-5 w-5" /> See my day
              </button>
            </div>
            <HomeMoreToday uid={user?.id} items={moreItems} />
          </section>

          <HomePaceDetails pace={dailySupport.pace} label="Next, follow-through and Circle">
          <aside className="space-y-6">
            <section aria-label="Next up" className={cn(card, 'launch-accent-time')}>
              <h2 className={label}><Clock className="h-5 w-5" aria-hidden />Next up</h2>
              {nextMeeting ? (
                <button type="button" onClick={() => setOpenItem(nextMeeting)} className="mt-3 block w-full text-left">
                  <p className="launch-accent-soft inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold"><Clock className="h-4 w-4" />{nextMeeting.time?.slice(0, 5)}</p>
                  <p className="mt-1 text-lg font-semibold text-launch-ink-deep">{nextMeeting.title}</p>
                </button>
              ) : <p className="mt-3 text-base text-launch-ink/75">Nothing else booked. Some space for me.</p>}
              <button type="button" onClick={() => navigate('/launch/memory?record=1')}
                className="mt-4 inline-flex min-h-[56px] items-center gap-2 text-base font-semibold text-launch-ink hover:underline">
                <Mic className="h-4 w-4" /> Record it when it starts
              </button>
            </section>

            <section aria-label="My follow-through this week" className={cn(card, 'launch-accent-done')}>
              <div className="flex items-baseline justify-between">
                <h2 className={label}><TrendingUp className="h-5 w-5" aria-hidden />Follow-through this week</h2>
                <span className={cn('font-instrument text-3xl', weekDone ? 'text-launch-ink' : 'text-launch-ink/50')}>{followPct}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-launch-gold/20" role="progressbar" aria-valuenow={followPct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${followPct}%`, background: 'linear-gradient(90deg, hsl(var(--launch-teal)), hsl(var(--launch-ink)))' }} />
              </div>
              <p className="mt-2 text-sm text-launch-ink/65">{weekDone} of {weekLive.length} done{waiting ? ` · ${waiting} waiting for a time` : ''}</p>
            </section>

            <section aria-label="My Support Circle" className={cn(card, 'launch-accent-people')}>
              <h2 className={label}><Users className="h-5 w-5" aria-hidden />No one walks alone</h2>
              <button type="button" onClick={() => navigate('/launch/support')} className="mt-3 flex min-h-[56px] w-full items-center gap-3 text-left">
                <span className="launch-accent-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-full"><Users className="h-5 w-5" /></span>
                <span className="text-base text-launch-ink-deep">
                  {circleCount ? `${circleCount} ${circleCount === 1 ? 'person' : 'people'} in my Support Circle. They see only what I share.` : 'Invite someone I trust. I choose what they see, and can turn it off.'}
                </span>
              </button>
            </section>
          </aside>
          </HomePaceDetails>
        </div>
      )}

      {offset === 0 && (
        <HomePaceDetails pace={dailySupport.pace} label="Vision and still open">
        <div className="grid gap-6 lg:grid-cols-2">
          <section aria-label="My Vision in ACTion" className={cn(card, 'launch-accent-vision')}>
            <h2 className={label}><Compass className="h-5 w-5" aria-hidden />My Vision in ACTion</h2>
            {vision ? (
              <button type="button" onClick={() => navigate('/launch/vision-statement')} className="mt-3 block text-left text-base text-launch-ink-deep hover:underline">
                {vision.length > 140 ? `${vision.slice(0, 140)}…` : vision}
              </button>
            ) : user?.id && shouldOfferVision(firstSession.recorded, vision, false) ? (
              <div className="mt-3"><VisionInvitation userId={user.id} /></div>
            ) : (
              <button type="button" onClick={() => navigate('/launch/vision-statement')} className="mt-3 min-h-[48px] text-left text-base text-launch-ink hover:underline">
                Shape the life I am building, one step at a time.
              </button>
            )}
          </section>
          <section aria-label="Still open" className={cn(card, 'launch-accent-time')}>
            <h2 className={label}><Inbox className="h-5 w-5" aria-hidden />Still open</h2>
            <div className="mt-3"><StillOpenList /></div>
            <p className="mt-2 text-sm text-launch-ink/60">Anything that slipped waits here, calmly.</p>
          </section>
        </div>
        </HomePaceDetails>
      )}

      <HomePaceDetails pace={offset === 0 ? dailySupport.pace : 'full'} label="See my week">
      <div className={cn(card, 'launch-accent-time')}>
        <HomeWeekStrip events={events} onOpen={setOpenItem} />
      </div>
      </HomePaceDetails>

      {user?.id && !(isCaregiver && subject === 'supporting') && <LaunchDailySupport {...dailySupport} />}

      {offset === 0 && <p className="pt-2 text-center text-sm text-launch-ink-deep/65">Step by step, you're building the life you choose. Every change saves as you go.</p>}
      <PriorityDetailSheet event={openItem} onClose={() => setOpenItem(null)} onSaved={() => void fetchEvents()} />

      <p className="pt-2 pb-8 text-center text-xs text-launch-ink/50">Today is mine. #IChoose</p>
      <TierSwitcherPill />
    </div>
  );
}
