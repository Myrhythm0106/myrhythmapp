/**
 * How someone chose to begin at Get Started. Both choices add a card straight
 * after the account is created, then carry on with the same set-up:
 *  - 'trial'  : free for 14 days, card at the start, nothing charged for 14 days,
 *               cancel before then and nothing is paid.
 *  - 'member' : register fully, membership starts today, first payment today.
 * Device-local; the account itself never depends on it.
 */
export type StartPlan = 'trial' | 'member';

const KEY = 'myrhythm_start_plan';
export const FREE_TRIAL_DAYS = 14;

export function readStartPlan(): StartPlan | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'trial' || v === 'member' ? v : null;
  } catch {
    return null;
  }
}

export function saveStartPlan(plan: StartPlan) {
  try {
    localStorage.setItem(KEY, plan);
  } catch {/* noop */}
}

/** Where to go straight after the account is created: the card step, for both choices. */
export function nextAfterAccount(plan: StartPlan): string {
  return `/launch/payment?from=setup&start=${plan}`;
}

/** Where set-up carries on once the card step is done. */
export function nextAfterCard(): string {
  // Straight to Home and the first recording. Who it's for and the questions are optional, offered there.
  return '/launch/home?first=1';
}

/** Days before the first charge: 14 for the free start, 0 when registering fully. */
export function daysBeforeFirstCharge(plan: StartPlan): number {
  return plan === 'trial' ? FREE_TRIAL_DAYS : 0;
}

/** What the card step asks the payment provider for. A card is always collected. */
export function checkoutRequest(plan: StartPlan, interval: 'month' | 'year') {
  return { plan: 'premium' as const, interval, startTrial: plan === 'trial' };
}

/**
 * Reads the choice from the address. The card step falls back to the saved choice;
 * the public questions pass useSaved=false so a plain Get Started is always the free 14 days.
 */
export function planFromSearch(search: string, useSaved = true): StartPlan {
  const params = new URLSearchParams(search);
  for (const key of ['start', 'plan']) {
    const v = params.get(key);
    if (v === 'trial' || v === 'member') return v;
  }
  if (params.get('intent') === 'founding') return 'member';
  return (useSaved ? readStartPlan() : null) ?? 'trial';
}

/** Whole days left of the free start, never below 0. */
export function freeDaysLeft(startIso: string, now: Date = new Date()): number {
  const start = new Date(startIso).getTime();
  if (Number.isNaN(start)) return 0;
  const used = Math.floor((now.getTime() - start) / 86_400_000);
  return Math.max(0, FREE_TRIAL_DAYS - used);
}

/** When the first charge falls for someone starting now: "today" or a written-out date such as "10 January 2027". */
export function firstChargeLabel(plan: StartPlan, now: Date = new Date()): string {
  const days = daysBeforeFirstCharge(plan);
  if (!days) return 'today';
  const due = new Date(now.getTime() + days * 86_400_000);
  return due.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
