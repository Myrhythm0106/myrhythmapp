import { describe, it, expect } from 'vitest';
import { nextAfterAccount, nextAfterCard, freeDaysLeft, daysBeforeFirstCharge, checkoutRequest, planFromSearch, firstChargeLabel } from './startPlan';

describe('start plan', () => {
  it('the free 14 days ask for a card straight after the account', () => {
    expect(nextAfterAccount('trial')).toBe('/launch/payment?from=setup&start=trial');
  });
  it('registering fully goes straight to membership after the account', () => {
    expect(nextAfterAccount('member')).toBe('/launch/payment?from=setup&start=member');
  });
  it('the free 14 days collect a card but charge nothing for 14 days', () => {
    expect(checkoutRequest('trial', 'month')).toEqual({ plan: 'premium', interval: 'month', startTrial: true });
    expect(daysBeforeFirstCharge('trial')).toBe(14);
  });
  it('registering fully starts the membership today', () => {
    expect(checkoutRequest('member', 'year')).toEqual({ plan: 'premium', interval: 'year', startTrial: false });
    expect(daysBeforeFirstCharge('member')).toBe(0);
  });
  it('after the card, I go straight to Home to record my first conversation', () => {
    expect(nextAfterCard()).toBe('/launch/home?first=1');
  });
  it('the card step reads the choice from its address', () => {
    expect(planFromSearch('?from=setup&start=member')).toBe('member');
    expect(planFromSearch('?from=setup&start=trial')).toBe('trial');
  });
  it('a clicked founding offer overrides a previously saved trial', () => {
    const previous = globalThis.localStorage;
    globalThis.localStorage = { length: 1, getItem: () => 'trial', setItem: () => {}, removeItem: () => {}, clear: () => {}, key: () => null };
    try {
      expect(planFromSearch('?intent=founding')).toBe('member');
      expect(planFromSearch('?plan=member')).toBe('member');
      expect(planFromSearch('?start=trial')).toBe('trial');
    } finally { globalThis.localStorage = previous; }
  });
  it('a plain Get Started is the free 14 days, whatever was tapped on an earlier visit', () => {
    const previous = globalThis.localStorage;
    globalThis.localStorage = { length: 1, getItem: () => 'member', setItem: () => {}, removeItem: () => {}, clear: () => {}, key: () => null };
    try {
      expect(planFromSearch('', false)).toBe('trial');
      expect(planFromSearch('?plan=member', false)).toBe('member');
      expect(planFromSearch('?intent=founding', false)).toBe('member');
      expect(planFromSearch('?from=setup')).toBe('member');
    } finally { globalThis.localStorage = previous; }
  });
  it('the first charge is 14 days after a free start, and today when joining', () => {
    const now = new Date('2026-12-27T12:00:00Z');
    expect(firstChargeLabel('trial', now)).toBe('10 January 2027');
    expect(firstChargeLabel('member', now)).toBe('today');
  });
  it('the free start lasts 14 days', () => {
    const start = '2026-06-03T09:00:00Z';
    expect(freeDaysLeft(start, new Date('2026-06-03T10:00:00Z'))).toBe(14);
    expect(freeDaysLeft(start, new Date('2026-06-16T10:00:00Z'))).toBe(1);
    expect(freeDaysLeft(start, new Date('2026-06-17T10:00:00Z'))).toBe(0);
  });
});
