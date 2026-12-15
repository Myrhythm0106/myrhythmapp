import { ReminderCard } from '@/launch/reminders/ReminderCard';
import React, { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { LaunchNav } from './LaunchNav';
import { GrowthFooter } from './GrowthFooter';
import { AccountDropdown } from './AccountDropdown';

import { CaptureDock } from './CaptureDock';
import { EditionBadge } from './EditionBadge';
import { LaunchPageHeader } from './LaunchPageHeader';
import { LaunchYouAreHereDial } from './LaunchYouAreHereDial';
import { usePersona } from '@/launch/persona/usePersona';
import { SubjectProvider } from '@/launch/persona/SubjectContext';
import { SubjectSwitch } from '@/launch/persona/SubjectSwitch';
import { useAppReady } from '@/hooks/useAppReady';
import { FirstLoopStrip } from '@/components/launch/firstLoop/FirstLoopCard';
import { LOOP_PATHS } from '@/launch/onboarding/firstLoop';
import { DayOpenWelcome } from '@/launch/daily/DayOpenWelcome';
import { useDayOpenWelcomeOpen } from '@/launch/daily/DayOpenWelcomeContext';
import { useInduction } from '@/launch/onboarding/useInduction';
import { useDisplayName } from '@/launch/profile/useDisplayName';
import { useAuth } from '@/hooks/useAuth';




// Onboarding steps, the dial stays hidden until the user reaches Home.
const ONBOARDING_PATHS = new Set([
  '/launch/signin',
  '/launch/signup',
  '/launch/register',
  '/launch/user-type',
  '/launch/assessment',
  '/launch/payment',
  '/launch/welcome',
]);

// Full-screen self-contained onboarding screens. They render their own
// h-[100svh] shell with internal scrolling and their own back button, so
// the layout must not add header, back row, page padding or bottom nav
// on top (that caused duplicate back buttons and double scrollbars).
const SELF_CONTAINED_PATHS = new Set([
  '/launch/register',
  '/launch/user-type',
  '/launch/payment',
]);



interface LaunchLayoutProps {
  children: ReactNode;
  showNav?: boolean;
  showFooter?: boolean;
  showHeader?: boolean;
}

export function LaunchLayout({ 
  children, 
  showNav = true, 
  showFooter = true,
  showHeader = true 
}: LaunchLayoutProps) {
  const location = useLocation();
  const { isCaregiver } = usePersona();
  const appReady = useAppReady();
  const isOnboardingPath = ONBOARDING_PATHS.has(location.pathname);
  const { user } = useAuth();
  const induction = useInduction();
  const greetName = useDisplayName('');
  const isSelfContained = SELF_CONTAINED_PATHS.has(location.pathname);
  const { isOpen: dayWelcomeOpen } = useDayOpenWelcomeOpen();

  const showBack =
    location.pathname !== '/launch/home' && location.pathname !== '/launch';
  // First-time setup stays linear. Returning users can still use the dial
  // while revisiting their assessment.
  const showDial = location.pathname === '/launch/welcome' || !isOnboardingPath || (
    appReady && ['/launch/assessment', '/launch/user-type', '/launch/welcome'].includes(location.pathname)
  );

  const isWelcomePage = location.pathname === '/launch/welcome';


  return (
    <SubjectProvider>
      {user && !isOnboardingPath && induction.finished && <DayOpenWelcome name={greetName} />}
      <div className={cn(
        "launch-theme flex flex-col pb-safe px-safe",
        dayWelcomeOpen && "invisible pointer-events-none",
        isSelfContained
          ? "h-[100svh] overflow-hidden"
          : "min-h-[100svh]",
        isWelcomePage ? "bg-[hsl(var(--launch-cream))]" : "bg-[hsl(var(--launch-cream-light))]"
      )} aria-hidden={dayWelcomeOpen || undefined}>

        {/* Progress strip, mounted inside the fixed-height column on
            self-contained screens so it never pushes the page past the
            viewport (App.tsx hides its global copy on these routes). */}
        {/* Get Started screens show JourneySteps instead of the old dot strip. */}

        {/* Top Header Bar */}
        {showHeader && !isSelfContained && (
          <header className="sticky top-0 z-[75] bg-launch-ivory/90 backdrop-blur-md border-b border-launch-gold/30 px-4 py-3 pt-safe">

            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 shrink-0">
                <div className="w-8 h-8 bg-[hsl(var(--launch-ink))] rounded-lg flex items-center justify-center ring-1 ring-[hsl(var(--launch-gold)/0.55)]">
                  <span className="text-[hsl(var(--launch-gold))] font-semibold text-sm" style={{ fontFamily: "'Sora', sans-serif" }}>M</span>
                </div>
                <span className="font-semibold text-lg text-[hsl(var(--launch-ink))] tracking-tight" style={{ fontFamily: "'Sora', sans-serif" }}>
                  MyRhythm
                </span>
                <EditionBadge variant="chip" className="hidden sm:inline-flex ml-1" />
              </div>

              {isCaregiver && (
                <div className="hidden md:flex flex-1 justify-center">
                  <SubjectSwitch />
                </div>
              )}

              {/* Right cluster: wayfinder dial first, profile button at the
                  far right, one aligned row, equal spacing. */}
              <div className="flex items-center gap-2 sm:gap-3">
                {showDial && (
                  <div className="shrink-0">
                    <LaunchYouAreHereDial />
                  </div>
                )}
                <AccountDropdown />
              </div>
            </div>
            {isCaregiver && (
              <div className="md:hidden mt-2 flex justify-center">
                <SubjectSwitch />
              </div>
            )}
          </header>
        )}


        {!isOnboardingPath && <ReminderCard />}

        {/* Main Content */}
        {isSelfContained ? (
          <main className="flex-1 min-h-0">{children}</main>
        ) : (
          <main className="flex-1 pb-20 md:pb-6">
            <div className="max-w-7xl mx-auto px-4 py-6">
              {showBack && <LaunchPageHeader />}
              {user && induction.finished && LOOP_PATHS.includes(location.pathname) && <FirstLoopStrip />}
              {children}
            </div>
          </main>
        )}

        {/* Growth Footer */}
        {showFooter && <GrowthFooter />}

        {/* Bottom Navigation (Mobile) */}
        {showNav && !isSelfContained && !isOnboardingPath && <LaunchNav />}

      </div>
      {/* Capture stays available on every in-app page. While the daily
          welcome is open it steps aside, so the one way into the day,
          "Start my day", is never covered. */}
      {!isOnboardingPath && !dayWelcomeOpen && <div className="launch-theme"><CaptureDock /></div>}
    </SubjectProvider>
  );
}
