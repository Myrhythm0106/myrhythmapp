import React, { useEffect, useRef, useState } from 'react';
import { resolveEntryRoute, getEntryState, type EntryState } from '@/launch/onboarding/entryRoute';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Brain,
  ChevronDown,
  Clock3,
  HelpCircle,
  LockKeyhole,
  User,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { EditionBadge } from '@/components/launch/EditionBadge';
import { MVPOnboardingModal } from './MVPOnboardingModal';
import { useAuth } from '@/hooks/useAuth';
import heroExecutiveImg from '@/assets/hero-composed-executive.jpg';
import recordImg from '@/assets/step-record-consultation.jpg';
import confirmImg from '@/assets/step-confirm-review.jpg';
import scheduleImg from '@/assets/step-schedule-balance.jpg';
import communityImg from '@/assets/step-community-circle.jpg';
import { LANDING_AUDIENCES } from '@/launch/persona/journeyCopy';

const photoChapters = [
  {
    title: 'Record a conversation or upload a report',
    image: recordImg,
    alt: 'A Black man speaking with a specialist, with a phone on the table',
    accent: 'act',
    description: 'MyRhythm brings what was discussed, and what you were asked or agreed to do, into a clear write-up for you to check.',
    details: ['Record with everyone’s permission, or upload a report.', 'Check the summary and next steps before choosing what to do.', 'Choose whether to keep the audio, the write-up, the actions, or all three.'],
  },
  {
    title: 'Confirm next steps',
    image: confirmImg,
    alt: 'A Black woman professional reviewing her next steps on a tablet in a bright office',
    accent: 'act',
    description: 'See what you were asked or agreed to do, with guidance and suggestions kept separate. You choose which steps to accept.',
    details: ['Edit the wording, owner and dates before accepting a step.', 'Leave out a suggestion that does not fit.', 'Open the original wording when it is available, if you need the context.'],
  },
  {
    title: 'Place it into your schedule',
    image: scheduleImg,
    alt: 'A Black professional planning his day at a desk, with his phone beside him',
    accent: 'time',
    description: 'MyRhythm suggests a time based on your answers, such as your best time of day. You can keep it, change it or leave the step out of your diary.',
    details: ['Choose when to be reminded.', 'See the step in your diary, with its conversation linked.', 'When reminded, tick it off or choose another day. You stay in control.'],
  },
  {
    title: 'Loop in someone you trust',
    image: communityImg,
    alt: 'Trusted people of different ages sharing a warm conversation around a table',
    accent: 'people',
    description: 'Invite a family member, friend or professional to help you follow through to done, only if you want to.',
    details: ['Choose who you invite and what each person can see.', 'Share a step or update without sharing your whole account.', 'Keep it private, or switch sharing off whenever you choose.'],
  },
];

function PhotoJourney() {
  return (
    <section aria-label="What you can expect from MyRhythm" className="border-b border-launch-gold/30 bg-launch-paper py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="font-instrument text-3xl text-launch-ink-deep sm:text-4xl">What you can expect</h2>
        <p className="mt-3 font-worksans text-base leading-7 text-launch-ink">From the conversation to a completed step, with your choices at every stage. Tap to read more.</p>
        <div className="mt-8 space-y-8 md:space-y-12">
          {photoChapters.map((chapter, index) => (
            <article key={chapter.title} aria-labelledby={`photo-chapter-${index}`} className={`launch-card launch-accent-${chapter.accent} overflow-hidden md:grid md:grid-cols-2 md:items-center`}>
              <img src={chapter.image} alt={chapter.alt} loading="lazy" width={1280} height={1024} className={`aspect-[4/3] w-full object-cover md:aspect-[5/4] ${index % 2 ? 'md:order-2' : ''}`} />
              <div className="p-5 sm:p-8">
                <h3 id={`photo-chapter-${index}`} className="font-instrument text-2xl leading-tight text-launch-ink-deep sm:text-3xl">{chapter.title}</h3>
                {index === 3 && <p className="mt-3 font-worksans text-base font-semibold text-launch-teal">No one walks alone.</p>}
                <Collapsible className="mt-4 border-t border-launch-gold/30">
                  <CollapsibleTrigger className="group flex min-h-14 w-full items-center justify-between gap-3 py-3 text-left font-worksans text-base font-semibold text-launch-teal">
                    What you can expect
                    <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="font-worksans text-base leading-7 text-launch-ink">
                    <p className="pt-2">{chapter.description}</p>
                    <ul className="mt-4 list-disc space-y-2 pb-2 pl-5">
                      {chapter.details.map(detail => <li key={detail}>{detail}</li>)}
                    </ul>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MVPCore4C() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (location.pathname === '/mvp/assessment' || params.get('open') === 'onboarding') {
      setIsOnboardingOpen(true);
    }
  }, [location]);

  const [entryState, setEntryState] = useState<EntryState>('new');
  useEffect(() => {
    let alive = true;
    getEntryState(user?.id).then((s) => { if (alive) setEntryState(s); });
    return () => { alive = false; };
  }, [user?.id]);

  useEffect(() => {
    const target = heroCtaRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroCtaVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const handleAuthAction = async () => {
    if (user) {
      await signOut();
      navigate('/launch/landingpage');
      return;
    }
    navigate('/launch/signin');
  };

  const handleFoundingAction = async () => {
    navigate('/launch/discover?plan=member');
  };

  const handlePrimary = () => {
    navigate('/launch/discover');
  };

  // Landing offers only Get Started or Log In. Signed-in people tapping Log In go straight in.
  const handleLogIn = async () => {
    if (user) {
      navigate(await resolveEntryRoute('start', user.id));
      return;
    }
    navigate('/launch/signin');
  };

  const primaryLabel = 'Get Started';
  const showFounding = entryState === 'new' || entryState === 'returning' || entryState === 'hasSnapshot';
  const firstName =
    String((user?.user_metadata as { name?: string } | undefined)?.name ?? '').trim().split(/\s+/)[0] ||
    user?.email?.split('@')[0] ||
    '';

  return (
    <div className="launch-theme public-page min-h-screen bg-launch-cream-light text-launch-ink-deep">
      <nav className="sticky top-0 z-50 border-b border-launch-gold/30 bg-launch-cream-light/90 backdrop-blur-xl" aria-label="Main navigation">
        <div className="mx-auto flex min-h-[72px] max-w-7xl flex-wrap items-center justify-between gap-x-2 px-3 py-2 md:px-8">
          <Button
            variant="ghost"
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}
            className="flex min-h-14 items-center gap-2 rounded-md px-0 text-left hover:bg-transparent md:gap-3"
            aria-label="MyRhythm, return to top"
          >
            <span className="hidden h-10 w-10 items-center justify-center rounded-full border border-launch-gold/30 bg-launch-ivory sm:flex">
              <Brain className="h-5 w-5 text-launch-teal" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-instrument text-2xl leading-none text-launch-ink-deep">MyRhythm</span>
              <span className="mt-1 block font-worksans text-[9px] font-semibold uppercase tracking-normal text-launch-moss">Memory-First Design™</span>
            </span>
          </Button>
          <div className="flex items-center gap-1 md:gap-2">
            {user && (
            <Button
              onClick={() => navigate('/help/getting-started')}
              variant="ghost"
              size="icon"
              className="hidden min-h-14 min-w-14 text-launch-moss hover:bg-launch-cream hover:text-launch-ink-deep md:inline-flex"
              aria-label="Help"
              title="Help"
            >
              <HelpCircle className="h-5 w-5" />
            </Button>
            )}
            {(
              <>
                <Button
                  onClick={handleLogIn}
                  variant="ghost"
                  className="min-h-14 px-3 font-worksans text-base font-bold text-launch-ink-deep hover:bg-launch-cream hover:text-launch-ink-deep md:px-5"
                >
                  <User className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                  Log In
                </Button>
                <Button
                  onClick={() => navigate('/launch/discover')}
                  variant="action"
                  className="min-h-14 rounded-md px-3 font-worksans text-base font-bold md:px-5"
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main>
        <section className="relative min-h-[calc(100svh-72px)] overflow-hidden border-b border-launch-gold/30">
          <div className="absolute inset-0">
            <img
              src={heroExecutiveImg}
              alt="A composed Black woman executive standing by the window of a light-filled office"
              width={1920}
              height={1088}
              className="h-full w-full object-cover object-[68%_center] md:object-[72%_center]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-launch-cream-light via-launch-cream-light/95 to-launch-cream-light/50 md:via-launch-cream-light/85 md:to-launch-cream-light/10" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-launch-cream-light via-transparent to-transparent" aria-hidden="true" />
          </div>

          <div className="relative mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl items-center px-5 pb-24 pt-6 md:px-8 md:pb-36 md:pt-20">
            <motion.div
              initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <EditionBadge variant="chip" />
              <p className="mt-5 font-worksans text-xs font-bold uppercase tracking-normal text-launch-teal md:mt-8">
                From what was said to what happens next
              </p>
              <h1 className="mt-4 font-instrument text-[2.6rem] leading-[0.98] text-launch-ink-deep sm:text-6xl md:mt-5 md:text-7xl lg:text-[5.25rem]">
                You don’t have to remember it all.
              </h1>
              <p className="mt-4 max-w-2xl font-instrument text-xl leading-snug text-launch-ink-deep md:mt-6 md:text-2xl">
                MyRhythm captures what was discussed, picks out what you were asked or agreed to do with a doctor, at work, with family or for yourself, and helps you follow through to done. Whether you’re rebuilding after a brain injury, living with a long-term condition, or simply have a full life, it stays with you from the moment something is said until it’s done.
              </p>
              <p className="mt-3 font-worksans text-base font-bold italic leading-7 text-launch-ink-deep/85 md:mt-5 md:text-lg md:leading-8">
                Captures it. Plans it. Keeps it. Follows it through.{" "}
                <span className="text-launch-teal">You stay in control.</span>
              </p>
              <div ref={heroCtaRef} className="mt-6 md:mt-9">
                {entryState === 'returning' && (
                  <p className="mb-3 font-instrument text-2xl text-launch-ink-deep">Welcome back. Here is where you left off.</p>
                )}
                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <Button
                    size="lg"
                    onClick={handlePrimary}
                    className="min-h-16 rounded-md bg-launch-teal px-8 font-worksans font-bold text-primary-foreground shadow-[0_18px_40px_-20px_hsl(var(--launch-ink-deep)/0.6)] hover:bg-launch-ink"
                  >
                    {primaryLabel}
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                  {showFounding && (
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={handleFoundingAction}
                      className="min-h-16 rounded-md border-launch-gold/60 bg-launch-ivory px-8 font-worksans font-bold text-launch-ink-deep hover:bg-launch-cream"
                    >
                      Become a Founding Member
                    </Button>
                  )}
                </div>
                {entryState === 'new' && (
                  <>
                    <p className="mt-4 max-w-md font-worksans text-sm leading-6 text-launch-ink-deep/70">
                      Start with three quick questions and try a sample conversation. No account, card or private recording needed for the preview. Then choose 14 days free (£10/month afterwards, card needed) or Founding Membership (£10/month for life while you remain a member). Cancel through Profile → My membership → Manage payment.
                    </p>
                    <p className="mt-2 font-worksans text-sm text-launch-ink-deep/75">
                      Already registered?{' '}
                      <button onClick={() => void handleLogIn()} className="min-h-11 font-bold text-launch-teal underline underline-offset-4">Log In</button>
                    </p>
                  </>
                )}
                {entryState === 'returning' && (
                  <p className="mt-4 font-worksans text-sm text-launch-ink-deep/75">
                    New here?{' '}
                    <button onClick={() => navigate('/launch/discover')} className="min-h-11 font-bold text-launch-teal underline underline-offset-4">Get Started</button>
                  </p>
                )}
                {user && (
                  <p className="mt-4 font-worksans text-sm text-launch-ink-deep/75">
                    Signed in as {firstName} ·{' '}
                    <button onClick={handleAuthAction} className="min-h-11 font-bold text-launch-teal underline underline-offset-4">Not you? Sign out</button>
                  </p>
                )}
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 pb-5 text-launch-ink-deep/65" aria-hidden="true">
            <span className="font-worksans text-[10px] font-bold uppercase tracking-normal">Follow the thread</span>
            <ArrowDown className="h-5 w-5 animate-bounce motion-reduce:animate-none" />
          </div>
        </section>

        <PhotoJourney />

        <section aria-labelledby="audience-heading" className="border-b border-launch-gold/30 bg-launch-ivory py-14 md:py-18">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="max-w-2xl">
              <p className="font-worksans text-xs font-bold uppercase tracking-normal text-launch-teal">Different lives, one connected journey</p>
              <h2 id="audience-heading" className="mt-3 font-instrument text-4xl text-launch-ink-deep">This is for you if...</h2>
            </div>
            <p className="mt-3 max-w-2xl font-worksans text-base leading-7 text-launch-ink-deep/70">Tap the one that sounds like you.</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {LANDING_AUDIENCES.map((item, index) => (
                <li key={item.fit}>
                  <Collapsible className="rounded-xl border border-launch-gold/40 bg-launch-ivory/90">
                    <CollapsibleTrigger className="group flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left">
                      <span className="font-worksans text-sm font-bold text-launch-teal">0{index + 1}</span>
                      <span className="flex-1 font-worksans text-base font-bold text-launch-ink-deep">{item.fit}</span>
                      <ChevronDown className="h-5 w-5 shrink-0 text-launch-ink-deep/60 transition-transform group-data-[state=open]:rotate-180" aria-hidden="true" />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <p className="px-4 pb-4 pl-11 font-worksans text-base leading-7 text-launch-ink-deep/75">{item.benefit}</p>
                    </CollapsibleContent>
                  </Collapsible>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-launch-gold/30 bg-launch-cream py-16 md:py-24" aria-labelledby="benefits-heading">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-worksans text-xs font-bold uppercase tracking-normal text-launch-teal">Made for real life</p>
              <h2 id="benefits-heading" className="mt-4 font-instrument text-4xl leading-tight text-launch-ink-deep md:text-5xl">
                Reassuring when memory or energy is harder. Useful when life is full.
              </h2>
              <p className="mt-5 font-worksans text-lg leading-8 text-launch-ink-deep/70">
                MyRhythm is designed for people rebuilding confidence after brain injury, navigating memory change, living with ADHD or stress, and for anyone whose responsibilities outrun the space in their head.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Clock3, title: 'Less to hold', text: 'Important details have somewhere reliable to live.', tone: 'text-launch-ember' },
                { icon: LockKeyhole, title: 'Your control', text: 'You review, edit, share and retain on your terms.', tone: 'text-launch-teal' },
                { icon: Brain, title: 'Your rhythm', text: 'Timing guidance adapts, but never takes away your choice.', tone: 'text-launch-gold' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-launch-gold/40 bg-launch-ivory p-6">
                    <Icon className={`h-6 w-6 ${item.tone}`} aria-hidden="true" />
                    <h3 className="mt-5 font-worksans text-lg font-bold text-launch-ink-deep">{item.title}</h3>
                    <p className="mt-2 font-worksans text-base leading-7 text-launch-ink-deep/70">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-launch-cream-light py-24 text-center md:py-32">
          <div className="mx-auto max-w-3xl px-5 md:px-8">
            <EditionBadge variant="inline" />
            <h2 className="mt-6 font-instrument text-4xl leading-tight text-launch-ink-deep md:text-6xl">
              You do not need to hold the whole plan in your head.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl font-worksans text-lg leading-8 text-launch-ink-deep/70">
              Founding Members help shape a simpler way to follow through to done, from the moment something is said.
            </p>
            <p className="mt-8 font-worksans text-sm font-semibold text-launch-ink-deep">
              Founding Edition · £10/month for life · 500 places
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                onClick={handlePrimary}
                className="min-h-16 w-full rounded-md bg-launch-teal px-8 font-worksans font-bold text-primary-foreground shadow-[0_18px_40px_-20px_hsl(var(--launch-ink-deep)/0.6)] hover:bg-launch-ink sm:w-auto"
              >
                {primaryLabel}
                <ArrowRight className="h-5 w-5" />
              </Button>
              {showFounding && (
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleFoundingAction}
                  className="min-h-16 w-full rounded-md border-launch-gold/60 bg-launch-ivory px-8 font-worksans font-bold text-launch-ink-deep hover:bg-launch-cream sm:w-auto"
                >
                  Become a Founding Member
                </Button>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-launch-gold/30 bg-launch-cream px-5 pb-32 pt-8 font-worksans text-sm text-launch-ink-deep/65 md:pb-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>MyRhythm supports planning and memory, helping you follow through to done. It does not diagnose or treat any condition.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="link" onClick={() => navigate('/privacy-policy')} className="min-h-11 px-0 text-launch-ink-deep/65">Privacy</Button>
            {/* Evidence lives inside the app, so only signed-in people see the link. */}
            {user && (
              <Button variant="link" onClick={() => navigate('/launch/science')} className="min-h-11 px-0 text-launch-ink-deep/65">Evidence</Button>
            )}
          </div>
        </div>
      </footer>

      <div
        aria-hidden={heroCtaVisible}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-launch-gold/30 bg-launch-cream-light/95 px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-18px_40px_-24px_hsl(var(--launch-ink-deep)/0.5)] backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none md:hidden ${
          heroCtaVisible ? 'pointer-events-none translate-y-full opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Button
            onClick={handlePrimary}
            className="min-h-14 flex-1 rounded-md bg-launch-teal px-4 font-worksans font-bold text-primary-foreground shadow-[0_14px_30px_-16px_hsl(var(--launch-ink-deep)/0.6)] hover:bg-launch-ink"
          >
            {primaryLabel}
            <ArrowRight className="h-5 w-5" />
          </Button>
          {showFounding && (
            <Button
              onClick={handleFoundingAction}
              variant="outline"
              className="min-h-14 flex-1 rounded-md border-launch-gold/60 bg-launch-ivory px-3 font-worksans text-sm font-bold text-launch-ink-deep hover:bg-launch-cream"
            >
              Founding Member
            </Button>
          )}
        </div>
      </div>

      <MVPOnboardingModal isOpen={isOnboardingOpen} onOpenChange={setIsOnboardingOpen} />
    </div>
  );
}
