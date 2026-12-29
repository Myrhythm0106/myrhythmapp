import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { addDays, format, isSameDay, startOfWeek, endOfWeek, min as minDate, max as maxDate } from 'date-fns';
import { ChevronDown, ChevronLeft, ChevronRight, Compass, Inbox, ListChecks, Plus, TrendingUp, Users } from 'lucide-react';
import { toast } from 'sonner';
import { useFirstSession } from '@/launch/onboarding/useFirstSession';
import { TierSwitcherPill } from './TierSwitcherPill';
import { usePersona } from '@/launch/persona/usePersona';
import { useSubject } from '@/launch/persona/SubjectContext';
import { useStage } from '@/launch/stage/useStage';
import { QuietHomePause } from './QuietHomePause';
import { useAuth } from '@/hooks/useAuth';
import { LaunchDailySupport, useLaunchDailySupport } from './LaunchDailySupport';
import { HomePaceControls, HomePaceDetails } from './HomePaceControls';
import { pacePriorities } from '@/launch/daily/dailySupport';
import { useLaunchCalendarEvents, type LaunchCalendarEvent } from '@/hooks/useLaunchCalendarEvents';
import { useLaunchPriorityHighlights, useLaunchSavedVision } from '@/hooks/useLaunchFocusDisplay';
import { pickTopThree, MAX_TOP } from '@/launch/today/topThree';
import { getHomeMode, setHomeMode, type HomeMode } from '@/launch/today/homePrefs';
import { savedPeakHours } from '@/launch/scheduling/suggestSlots';
import { supabase } from '@/integrations/supabase/client';
import { StillOpenList } from '@/launch/reminders/StillOpenList';
import { HomePriorities } from '../home/HomePriorities';
import { HomeWeekStrip } from '../home/HomeWeekStrip';
import { HomeDayReview } from '../home/HomeDayReview';
import { HomeMoreToday, type MoreItem } from '../home/HomeMoreToday';
import { HomeNextStep } from '../home/HomeNextStep';
import { HomeGlance } from '../home/HomeGlance';
import { HomeRhythm } from '../home/HomeRhythm';
import { HomeEnergyCheckIn } from '../home/HomeEnergyCheckIn';
import { PriorityDetailSheet } from '../home/PriorityDetailSheet';
import { cn } from '@/lib/utils';
import { getResumeStep } from '@/launch/onboarding/resumePoint';
import { ResumeSetupCard } from './ResumeSetupCard';
import { FirstLoopCard } from '@/components/launch/firstLoop/FirstLoopCard';
import { LaunchInduction } from '@/components/launch/induction/LaunchInduction';
import { useInduction } from '@/launch/onboarding/useInduction';
import { VisionInvitation } from '@/components/launch/vision/VisionInvitation';
import { shouldOfferVision } from '@/launch/vision/actionVision';

/** Home: one executive briefing, with every commitment and detail close at hand. */
export function QuietHome() {
  const navigate = useNavigate();
  const { isCaregiver } = usePersona();
  const { subject } = useSubject();
  const { isPause } = useStage();
  const firstSession = useFirstSession();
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
  React.useEffect(() => { setLaterOpen(mode === 'list'); }, [mode]);
  const [offset, setOffset] = React.useState<-1 | 0 | 1>(0);
  const [openItem, setOpenItem] = React.useState<LaunchCalendarEvent | null>(null);
  const [laterOpen, setLaterOpen] = React.useState(false);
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

  const todays = events.filter(e => isSameDay(e.date, today));
  const top = React.useMemo(() => {
    const picked = pickTopThree(todays, starred.ids, []);
    const ticked = todays.filter(e => justDone.includes(e.id) && e.status === 'done');
    return [...ticked, ...picked].slice(0, MAX_TOP);
  }, [todays, starred.ids, justDone]);
  const visibleTop = pacePriorities(top, dailySupport.pace);
  const live = (list: LaunchCalendarEvent[]) => list.filter(e => e.status !== 'cancelled' && !e.requiresAcceptance);
  const todayLive = live(todays);
  const weekLive = live(events.filter(e => e.date >= startOfWeek(today, { weekStartsOn: 1 }) && e.date <= endOfWeek(today, { weekStartsOn: 1 })));
  const suggestions = todays.filter(e => e.requiresAcceptance).length;
  const peaks = savedPeakHours(user?.id);

  const moreItems: MoreItem[] = [];
  if (suggestions) moreItems.push({ label: 'Suggested by my Support Circle', detail: `${suggestions} to confirm`, to: '/launch/calendar?view=day' });
  if (peaks) moreItems.push({ label: 'My best focus time', detail: `${peaks[0]}–${peaks[peaks.length - 1]}`, to: '/launch/calendar?view=day' });

  const toggle = async (e: LaunchCalendarEvent) => {
    if (e.status === 'done') {
      await updateStatus(e.id, 'pending');
      setJustDone(d => d.filter(id => id !== e.id));
      return;
    }
    setJustDone(d => [...d, e.id]);
    await updateStatus(e.id, 'done');
    toast('Marked done in my diary', { action: { label: 'Undo', onClick: () => { void updateStatus(e.id, 'pending'); setJustDone(d => d.filter(id => id !== e.id)); } } });
  };

  const chooseMode = (m: HomeMode) => { setMode(m); setHomeMode(user?.id, m); };
  const focusDate = addDays(today, offset);

  if (isPause) return <QuietHomePause />;

  const weekDone = weekLive.filter(e => e.status === 'done').length;
  const followPct = weekLive.length ? Math.round((weekDone / weekLive.length) * 100) : 0;
  const card = 'launch-card rounded-2xl p-5 sm:p-6';
  const label = 'launch-home-heading flex items-center gap-3 text-lg font-semibold text-launch-ink-deep';
  const todayDone = todayLive.filter(e => e.status === 'done').length;
  const todayOpen = todayLive.length - todayDone;
  const standing = !todayLive.length
    ? 'A clear day. You choose what goes in it.'
    : todayOpen === 0
      ? `All ${todayLive.length} done today. People can count on you.`
      : `${todayLive.length} ${todayLive.length === 1 ? 'thing' : 'things'} today, ${todayDone} done. You choose what comes first.`;
  const nextStep = visibleTop.find(e => e.status === 'pending') ?? todayLive.find(e => e.status === 'pending') ?? null;
  const laterToday = todayLive
    .filter(e => mode === 'list' ? !visibleTop.some(item => item.id === e.id) : e.id !== nextStep?.id)
    .sort((a, b) => (a.time || '23:59').localeCompare(b.time || '23:59'));
  const paceLabel = dailySupport.pace === 'one' ? 'Just one thing' : dailySupport.pace === 'lighter' ? 'Lighter' : 'Full';

  const visionCard = (
    <section aria-label="My Vision in ACTion" className={cn(card, 'launch-accent-vision launch-card-vision')}>
              <h2 className={label}><Compass className="h-5 w-5" aria-hidden />My Vision in ACTion</h2>
              {vision ? (
                <button type="button" onClick={() => navigate('/launch/vision-statement')} className="mt-3 block text-left text-base text-launch-ink-deep hover:underline">
                  {vision.length > 140 ? `${vision.slice(0, 140)}…` : vision}
                </button>
              ) : user?.id && shouldOfferVision(firstSession.recorded, vision, false) ? (
                <div className="mt-3"><VisionInvitation userId={user.id} /></div>
              ) : (
                <button type="button" onClick={() => navigate('/launch/vision-statement')} className="mt-3 min-h-[56px] text-left text-base text-launch-ink hover:underline">
                  Shape the life I am building, one step at a time.
                </button>
              )}
            </section>
  );

  return (
    <div className="launch-home-briefing mx-auto max-w-[1420px] space-y-6 px-0 py-2 sm:px-2 sm:py-4">
      <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="mb-1 text-sm font-semibold uppercase tracking-[0.12em] text-launch-ink">My daily rhythm</p>
            <h1 className="text-3xl font-semibold leading-tight tracking-[-0.035em] text-launch-ink-deep sm:text-4xl">
              {offset === 0 ? mode === 'dashboard' ? 'Today, at a glance' : 'Today, in detail' : offset === -1 ? 'Yesterday, at a glance' : 'Tomorrow, at a glance'}
            </h1>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Yesterday" disabled={offset === -1} onClick={() => setOffset(offset === 1 ? 0 : -1)}
              className="flex h-14 w-14 items-center justify-center rounded-full text-launch-ink-deep hover:bg-launch-teal/10 disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
            <p className="text-center text-base font-medium text-launch-ink-deep">{format(focusDate, 'EEE d MMM')}</p>
            <button type="button" aria-label="Tomorrow" disabled={offset === 1} onClick={() => setOffset(offset === -1 ? 0 : 1)}
              className="flex h-14 w-14 items-center justify-center rounded-full text-launch-ink-deep hover:bg-launch-teal/10 disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        {offset === 0 ? <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div role="group" aria-label="How I see my priorities" className="grid grid-cols-2 rounded-xl border border-launch-teal/25 bg-launch-ivory p-1">
              {(['dashboard', 'list'] as HomeMode[]).map(m => <button key={m} type="button" aria-pressed={mode === m} onClick={() => chooseMode(m)}
                className={cn('min-h-[56px] rounded-lg px-4 text-base font-semibold transition', mode === m ? 'bg-launch-teal/15 text-launch-ink-deep ring-1 ring-inset ring-launch-teal/30' : 'text-launch-ink-deep/75 hover:bg-launch-cream')}>
                {m === 'dashboard' ? 'At a glance' : 'Detailed view'}
              </button>)}
            </div>
            <button type="button" onClick={() => navigate('/launch/memory?record=1')}
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl px-3 font-semibold text-launch-ink hover:bg-launch-teal/10"><Plus className="h-5 w-5" aria-hidden /> Quick capture</button>
          </div>
          <p className="text-base leading-relaxed text-launch-ink-deep/75">{standing}</p>
        </> : <button type="button" onClick={() => setOffset(0)} className="min-h-[56px] rounded-xl border border-launch-teal/40 px-5 font-semibold text-launch-ink hover:bg-launch-cream">Back to today</button>}
      </motion.header>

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

      {offset === 0 && mode === 'dashboard' && <HomeGlance
        nextStep={<HomeNextStep event={nextStep} allDone={todayLive.length > 0 && todayOpen === 0}
          onToggle={e => void toggle(e)} onReschedule={setOpenItem}
          onConversation={e => navigate(`/launch/memory?open=${e.sourceRecordingId}`)}
          onRecord={() => navigate('/launch/memory?record=1')} onPlan={() => navigate('/launch/calendar?view=day')} />}
        energy={user?.id && <div className="space-y-3">
          <HomeEnergyCheckIn key={`energy-${user.id}`} {...dailySupport} />
          <details className="rounded-xl border border-launch-gold/30 px-4">
            <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-2 text-base font-semibold text-launch-ink-deep">My day, my way <span className="text-sm text-launch-ink">{paceLabel}</span></summary>
            <div className="pb-4"><HomePaceControls key={user.id} {...dailySupport} compact /></div>
          </details>
        </div>}
        vision={visionCard} laterCount={laterToday.length} waitingCount={waiting} doneCount={weekDone}
        later={laterToday.length ? <HomePriorities items={laterToday} mode="list" onToggle={e => void toggle(e)} onOpen={setOpenItem} /> : <p className="text-base text-launch-ink-deep">Nothing else later today.</p>}
        waiting={<div className="space-y-3 text-base text-launch-ink-deep"><p>Your saved steps wait until you choose a time.</p>{waiting > 0 && <button type="button" onClick={() => navigate('/launch/commit')} className="min-h-[56px] rounded-xl border border-launch-teal/40 px-4 font-semibold">Choose times</button>}</div>}
        followThrough={<div className="space-y-4 text-base text-launch-ink-deep"><p>{weekDone} of {weekLive.length} done this week</p><StillOpenList /><button type="button" onClick={() => navigate('/launch/support')} className="flex min-h-[56px] items-center gap-2 rounded-xl px-2 font-semibold text-launch-ink"><Users className="h-5 w-5" aria-hidden />My Support Circle</button></div>}
      />}

      {offset === 0 && mode === 'list' && (
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,1fr)]">
          <div className="space-y-4">
            {visibleTop.length === 0 ? (
              <HomeNextStep event={nextStep} allDone={todayLive.length > 0 && todayOpen === 0}
                onToggle={e => void toggle(e)} onReschedule={setOpenItem}
                onConversation={e => navigate(`/launch/memory?open=${e.sourceRecordingId}`)}
                onRecord={() => navigate('/launch/memory?record=1')}
                onPlan={() => navigate('/launch/calendar?view=day')} />
            ) : (
              <section aria-label="Your priorities in detail" className={cn(card, 'launch-accent-act')}>
                <h2 className={label}><ListChecks className="h-5 w-5" aria-hidden /> Your priorities in detail</h2>
                <div className="mt-4"><HomePriorities items={visibleTop} mode="list" onToggle={e => void toggle(e)} onOpen={setOpenItem} /></div>
              </section>
            )}

            <details open={laterOpen} onToggle={event => setLaterOpen(event.currentTarget.open)} className="group launch-card launch-accent-time rounded-2xl px-6">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-launch-ink-deep">
                <span className="launch-folded-label">Later today <span className="launch-count-chip">{laterToday.length}</span></span>
                <ChevronDown className="h-5 w-5 shrink-0 text-launch-ink transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="border-t border-launch-gold/20 pb-4 pt-2">
                {laterToday.length ? <HomePriorities items={laterToday} mode="list" onToggle={e => void toggle(e)} onOpen={setOpenItem} />
                  : <p className="py-3 text-base text-launch-ink-deep/70">Nothing else later today.</p>}
              </div>
            </details>

            <details className="group launch-card launch-accent-act rounded-2xl px-6">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-launch-ink-deep">
                <span className="launch-folded-label">Waiting for a time <span className="launch-count-chip">{waiting}</span></span>
                <ChevronDown className="h-5 w-5 shrink-0 text-launch-ink transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="border-t border-launch-gold/20 py-4">
                <p className="text-base text-launch-ink-deep/75">Your saved steps wait here until you choose a time. Nothing is scheduled without you.</p>
                {waiting > 0 && <button type="button" onClick={() => navigate('/launch/commit')} className="mt-3 min-h-[56px] rounded-xl border border-launch-teal/40 px-5 font-semibold text-launch-ink hover:bg-launch-cream">Choose times</button>}
              </div>
            </details>
            <HomeMoreToday uid={user?.id} items={moreItems} />
          </div>

          <aside className="space-y-5" aria-label="Today's companion details">
            <HomeRhythm events={todayLive} peakHours={peaks} nextStepId={nextStep?.id} onOpen={setOpenItem} onOpenCalendar={() => navigate('/launch/calendar?view=day')} />
            {user?.id && <HomeEnergyCheckIn key={`energy-${user.id}`} {...dailySupport} />}
            {user?.id && (
              <details className="group launch-card launch-accent-people rounded-2xl px-6">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-launch-ink-deep">
                  <span className="launch-folded-label">My day, my way <span className="launch-count-chip">{paceLabel}</span></span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-launch-ink transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="border-t border-launch-gold/20 py-4"><HomePaceControls key={user.id} {...dailySupport} compact /></div>
              </details>
            )}
          </aside>
        </div>
      )}

      {offset === 0 && mode === 'list' && (
        <HomePaceDetails pace={dailySupport.pace} label="Follow-through, Circle and Vision">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <section aria-label="My follow-through this week" className={cn(card, 'launch-accent-done')}>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className={label}><TrendingUp className="h-5 w-5" aria-hidden />Follow-through</h2>
                <span className={cn('font-instrument text-3xl', weekDone ? 'text-launch-ink' : 'text-launch-ink/50')}>{followPct}%</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-launch-gold/20" role="progressbar" aria-valuenow={followPct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full bg-launch-teal transition-all duration-700" style={{ width: `${followPct}%` }} />
              </div>
              <p className="mt-3 text-sm text-launch-ink/65">{weekDone} of {weekLive.length} done this week</p>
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

            {visionCard}

            <section aria-label="Still open" className={cn(card, 'launch-accent-time')}>
              <h2 className={label}><Inbox className="h-5 w-5" aria-hidden />Still open</h2>
              <div className="mt-3"><StillOpenList /></div>
              <p className="mt-2 text-sm text-launch-ink/60">Anything that slipped waits here, calmly.</p>
            </section>
          </div>
        </HomePaceDetails>
      )}

      {(offset !== 0 || mode === 'list') && <HomePaceDetails pace={offset === 0 ? dailySupport.pace : 'full'} label="See my week">
        <div className={cn(card, 'launch-accent-time')}><HomeWeekStrip events={events} onOpen={setOpenItem} /></div>
      </HomePaceDetails>}

      {/* Guidance follows the actual day, never pushes it off screen. */}
      {offset === 0 && <LaunchInduction />}
      {offset === 0 && (induction.finished || !induction.visible) && <FirstLoopCard />}
      {resumeStep && firstSession.recorded && !induction.visible && <ResumeSetupCard step={resumeStep} />}
      {mode === 'list' && user?.id && !(isCaregiver && subject === 'supporting') && <LaunchDailySupport {...dailySupport} />}
      {offset === 0 && <p className="pt-2 text-center text-sm text-launch-ink-deep/65">Step by step, you're building the life you choose. Every change saves as you go.</p>}
      <PriorityDetailSheet event={openItem} onClose={() => setOpenItem(null)} onSaved={() => void fetchEvents()} />
      <p className="pb-8 pt-2 text-center text-xs text-launch-ink/50">Today is mine. #IChoose</p>
      <TierSwitcherPill />
    </div>
  );
}
