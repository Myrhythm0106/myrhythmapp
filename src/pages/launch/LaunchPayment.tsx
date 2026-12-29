import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Brain, Check, Shield, CreditCard, ArrowRight, ArrowLeft, Loader2, Sparkles, KeyRound, Copy, ChevronDown, FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { friendsFamilyConfig, isFriendsFamilyCode } from '@/config/pricing';
import { setResumePoint, clearResumePoint } from '@/launch/onboarding/resumePoint';
import { saveStartPlan, planFromSearch, checkoutRequest, type StartPlan } from '@/launch/onboarding/startPlan';
import { JourneySteps } from '@/components/launch/JourneySteps';

const STRIPE_MODE = (import.meta.env.VITE_STRIPE_MODE || 'live').toLowerCase();
const IS_TEST_MODE = STRIPE_MODE === 'test';

const plans = [
  { id: 'monthly', name: 'Monthly', price: '£10', interval: 'month', popular: false },
  { id: 'yearly', name: 'Yearly', price: '£84', interval: 'year', popular: true, savings: 'Save 30%' },
];

const features = [
  'Memory Bridge - Voice to Action',
  'Support Circle - Shared accountability',
  'Smart Calendar with energy-based scheduling',
  'Gratitude journal & mood tracking',
  'Brain games & cognitive exercises',
  'Progress analytics & insights',
  'Long recordings, with retention settings I control',
];

const testCards = [
  { label: 'Success', number: '4242 4242 4242 4242' },
  { label: 'Declined', number: '4000 0000 0000 0002' },
  { label: '3D Secure challenge', number: '4000 0025 0000 3155' },
  { label: 'Insufficient funds', number: '4000 0000 0000 9995' },
];

const redeemErrorCopy: Record<string, string> = {
  not_authenticated: 'Please sign in first, then try again.',
  invalid_code: "That code doesn't look right. Check spelling and try again.",
  inactive_code: 'That code has been switched off.',
  expired_code: 'That code has expired.',
  code_exhausted: 'That code has already been used the maximum number of times.',
};

export default function LaunchPayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const cameFromReport = Boolean((location.state as { fromReport?: boolean } | null)?.fromReport);
  const fromSetup = new URLSearchParams(location.search).get('from') === 'setup';
  const [startPlan, setStartPlan] = useState<StartPlan>(() => planFromSearch(location.search));
  const isTrial = startPlan === 'trial';
  const switchStart = () => {
    const next: StartPlan = isTrial ? 'member' : 'trial';
    setStartPlan(next);
    saveStartPlan(next);
    // Keep the address in step with the visible choice, so a refresh or sign-in detour returns to it.
    const params = new URLSearchParams(location.search);
    params.delete('plan');
    params.set('start', next);
    navigate(`${location.pathname}?${params}`, { replace: true, state: location.state });
  };
  const [snapshot, setSnapshot] = useState<{ total: number; windowStart?: string; windowEnd?: string } | null>(null);
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [isLoading, setIsLoading] = useState(false);
  const [code, setCode] = useState('');
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [needsAuth, setNeedsAuth] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const isFF = isFriendsFamilyCode(code);

  // Remember the plan they picked so nothing is retyped after a sign-in detour.
  React.useEffect(() => {
    const remembered = localStorage.getItem('myrhythm_selected_plan');
    if (!fromSetup && (remembered === 'monthly' || remembered === 'yearly')) setSelectedPlan(remembered);
    setResumePoint('/launch/payment');
  }, []);

  // Carry the snapshot context through when arriving from the report.
  React.useEffect(() => {
    if (!cameFromReport) return;
    try {
      const saved = localStorage.getItem('myrhythm_launch_mode');
      if (!saved) return;
      const data = JSON.parse(saved);
      const score = data?.brainHealthScore ?? data?.assessmentResults?.brainHealthScore;
      if (score && typeof score.total === 'number') {
        const pw = data?.assessmentResults?.productivityWindow ?? score.productivityWindow ?? null;
        setSnapshot({
          total: score.total,
          windowStart: pw?.productiveStart,
          windowEnd: pw?.productiveEnd,
        });
      }
    } catch { /* noop */ }
  }, [cameFromReport]);

  React.useEffect(() => {
    localStorage.setItem('myrhythm_selected_plan', selectedPlan);
  }, [selectedPlan]);

  // Waits for auth to settle instead of bouncing on a not-yet-loaded session.
  const requireSession = async () => {
    let session = (await supabase.auth.getSession()).data.session;
    if (!session) {
      await new Promise((r) => setTimeout(r, 600));
      session = (await supabase.auth.getSession()).data.session;
    }
    if (!session) {
      setNeedsAuth(true);
      toast.message('Please log in first, then you will come straight back here.');
      navigate('/launch/signin', { state: { from: window.location.pathname + window.location.search } });
      return null;
    }
    setNeedsAuth(false);
    return session;
  };

  const handleRedeemCode = async () => {
    const trimmed = code.trim();
    if (!trimmed) {
      toast.error('Enter an access code first');
      return;
    }
    setIsRedeeming(true);
    try {
      const session = await requireSession();
      if (!session) return;
      const { data, error } = await supabase.rpc('redeem_access_code', { p_code: trimmed });
      if (error) throw error;
      const result = data as { success: boolean; error?: string };
      if (!result?.success) {
        toast.error(redeemErrorCopy[result?.error || ''] || 'Could not redeem that code.');
        return;
      }
      toast.success("You're in! Welcome, Founding Member.");
      clearResumePoint();
      navigate('/launch/home?first=1');
    } catch (err: any) {
      console.error('Redeem error:', err);
      toast.error(err.message || 'Could not redeem that code.');
    } finally {
      setIsRedeeming(false);
    }
  };

  const [showOther, setShowOther] = useState(false);
  const handleStartTrial = async () => {
    setIsLoading(true);
    setCheckoutError(null);
    try {
      const session = await requireSession();
      if (!session) return;
      const userType = localStorage.getItem('myrhythm_user_type') || 'wellness';
      const interval = selectedPlan === 'yearly' ? 'year' : 'month';
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: { ...checkoutRequest(startPlan, interval), userType },
      });
      if (error) throw error;
      if (data?.url) {
        toast.message('Taking you to secure checkout...');
        let framed = false;
        try { framed = window.self !== window.top; } catch { framed = true; }
        if (framed) {
          const w = window.open(data.url, '_blank', 'noopener');
          if (!w) window.location.href = data.url;
        } else {
          window.location.href = data.url;
        }
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      setCheckoutError("The card page isn't available just now. Nothing was charged. You can try again, or use an access code below to go straight in.");
    } finally {
      setIsLoading(false);
    }
  };


  const copyCard = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num.replace(/\s/g, ''));
      toast.success('Card number copied');
    } catch {
      toast.error('Copy failed, select and copy manually');
    }
  };

  if (fromSetup) {
    return (
      <div className="h-full min-h-0 overflow-y-auto bg-launch-cream-light px-4 py-6 pt-safe pb-safe">
        <main className="mx-auto w-full max-w-md space-y-6">
          <JourneySteps current={2} />
          <header className="space-y-3">
            <h1 className="font-display text-3xl text-launch-ink-deep">Add my card</h1>
            <p className="text-base leading-relaxed text-launch-ink-deep/80">
              {isTrial ? 'My first 14 days are free. Nothing is charged today.' : 'My Founding Membership starts today.'}
            </p>
          </header>
          <div className="border-y border-launch-gold/30 py-5 space-y-2">
            <p className="text-lg font-semibold text-launch-ink-deep">
              {selectedPlan === 'yearly' ? '£84 a year' : '£10 a month'}
              {isTrial && <span className="block text-base font-normal">After my free 14 days.</span>}
            </p>
            <p className="text-base leading-relaxed text-launch-ink-deep/80">
              {isTrial ? 'Charged automatically after 14 days, then each billing period until you cancel.' : 'Your first payment is today, then each billing period until you cancel.'}
            </p>
            <p className="text-base leading-relaxed text-launch-ink-deep/80">To cancel, open Profile → My membership → Manage payment, then cancel in Stripe. Cancel before your trial ends to pay nothing.</p>
          </div>
          {IS_TEST_MODE && <p role="status" className="text-base text-launch-ember">Test payments only. I use a Stripe test card, not a real card.</p>}
          {checkoutError && <p role="alert" className="text-base text-launch-ember">{checkoutError}</p>}
          <Button onClick={handleStartTrial} disabled={isLoading} className="w-full h-auto min-h-14 whitespace-normal bg-brand-orange-500 hover:bg-brand-orange-600 text-primary-foreground py-4">
            {isLoading ? <><Loader2 className="h-5 w-5 animate-spin" /> Opening my card page</> : <><CreditCard className="h-5 w-5" />{checkoutError ? 'Try again' : 'Continue to my card'}<ArrowRight className="h-5 w-5" /></>}
          </Button>
          <p className="flex items-start gap-2 text-base text-launch-ink-deep/80"><Shield className="mt-1 h-5 w-5 shrink-0" />My card is handled securely by Stripe. Then straight to Home to record my first conversation.</p>
          <Collapsible open={showOther || !!checkoutError} onOpenChange={setShowOther}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="min-h-11 h-auto w-full whitespace-normal justify-between text-launch-ink-deep">Other options or an access code<ChevronDown className="h-5 w-5" /></Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 pt-4">
              <Button variant="outline" onClick={switchStart} className="min-h-14 h-auto w-full whitespace-normal border-launch-gold/50 text-launch-ink-deep">{isTrial ? 'Join today instead' : 'Start free for 14 days instead'}</Button>
              <div className="grid grid-cols-2 gap-2">
                {plans.map(option => <Button key={option.id} variant="outline" aria-pressed={selectedPlan === option.id} onClick={() => setSelectedPlan(option.id)} className="min-h-14 h-auto whitespace-normal border-launch-gold/50 text-launch-ink-deep">{option.price} / {option.interval}</Button>)}
              </div>
              <div id="access-code-panel" className="space-y-3">
                <label htmlFor="setup-access-code" className="block text-base text-launch-ink-deep">My access code</label>
                <Input id="setup-access-code" value={code} onChange={e => setCode(e.target.value.toUpperCase())} autoCapitalize="characters" className="h-14 text-base" onKeyDown={e => { if (e.key === 'Enter') handleRedeemCode(); }} />
                <Button onClick={handleRedeemCode} disabled={isRedeeming || !code.trim()} variant="outline" className="min-h-14 w-full border-launch-gold/50 text-launch-ink-deep">{isRedeeming ? <Loader2 className="animate-spin" /> : 'Use my access code'}</Button>
              </div>
              <Button variant="ghost" onClick={() => navigate('/launch/landingpage')} className="min-h-11 w-full text-launch-ink-deep">Finish later</Button>
              {IS_TEST_MODE && <p className="text-base text-launch-ink-deep/80">Test card: 4242 4242 4242 4242. Future expiry, any three-digit security code.</p>}
            </CollapsibleContent>
          </Collapsible>
        </main>
      </div>
    );
  }

  return (
    <div className="h-full min-h-0 bg-launch-cream-light flex flex-col overflow-hidden pt-safe pb-safe px-safe">
      <div className="flex-1 overflow-y-auto py-8 px-4">
        <div className="max-w-3xl mx-auto">
          <Button
            type="button"
            variant="ghost"
            onClick={() => navigate(cameFromReport ? '/launch/welcome' : '/launch/landingpage')}
            className="mb-4 min-h-[44px] px-0 text-sm font-medium text-launch-ink/75 hover:text-launch-ink"
            aria-label={cameFromReport ? 'Back to my report' : 'Back to MyRhythm'}
          >
            <ArrowLeft className="h-4 w-4" />
            {cameFromReport ? 'Back to my report' : 'Back to MyRhythm'}
          </Button>

          {fromSetup && (
            <div className="mb-6 rounded-2xl border border-launch-gold/40 bg-launch-ivory px-5 py-4" role="status">
              <p className="font-semibold text-launch-ink-deep">
                {isTrial ? 'My account is ready. Next: add my card for my free 14 days.' : 'My account is ready. Next: secure my membership.'}
              </p>
              <p className="mt-1 text-sm leading-6 text-launch-ink-deep/80">
                {isTrial
                  ? 'Nothing is charged for 14 days. After this I tell MyRhythm about me and answer a few questions.'
                  : 'My membership starts today. After this I tell MyRhythm about me and answer a few questions.'}
              </p>
              <Button variant="outline" className="mt-3 min-h-14 w-full sm:w-auto border-launch-gold/50" onClick={switchStart}>
                {isTrial ? 'Join now instead' : 'Start free for 14 days instead'}
              </Button>
            </div>
          )}

          {cameFromReport && snapshot && (
            <div className="mb-8 rounded-2xl border border-launch-gold/40 bg-launch-ivory px-5 py-5">
              <p className="font-worksans text-xs font-bold uppercase tracking-normal text-launch-teal">
                My snapshot is ready
              </p>
              <p className="mt-2 font-instrument text-3xl text-launch-ink-deep">
                {snapshot.total}/100
                {snapshot.windowStart && snapshot.windowEnd && (
                  <span className="font-worksans text-base font-medium text-launch-ink-deep/70">
                    {' · best window '}
                    {snapshot.windowStart}–{snapshot.windowEnd}
                  </span>
                )}
              </p>
              <p className="mt-3 font-worksans text-sm leading-6 text-launch-ink-deep/75">
                My snapshot stays mine, free. Membership helps me follow through to done with the full plan and
                Support Circle, completing what the snapshot started.
              </p>
            </div>
          )}

          {needsAuth && (
            <div
              className="mb-6 rounded-2xl border-2 border-launch-gold/50 bg-white px-4 py-4"
              role="alert"
            >
              <p className="font-semibold text-launch-ink">Confirm your details to continue</p>
              <p className="mt-1 text-sm text-launch-ink/70">
                My plan is saved. Sign in and I'll come straight back to this page, nothing to retype.
              </p>
              <Button
                className="mt-3 min-h-[56px] w-full"
                onClick={() => navigate('/launch/register?next=/launch/payment')}
              >
                Confirm and continue
              </Button>
            </div>
          )}

          <p className="mb-6 text-base text-launch-ink-deep">To cancel, open Profile → My membership → Manage payment, then cancel in Stripe. Your trial lasts 14 days, with no day-seven charge. Cancel before it ends to pay nothing.</p>


          {checkoutError && (
            <div
              className="mb-6 rounded-2xl border-2 border-launch-ember/50 bg-white px-4 py-4"
              role="alert"
            >
              <p className="font-semibold text-launch-ink">Checkout didn't start</p>
              <p className="mt-1 text-sm text-launch-ink/70">{checkoutError}</p>
              <div className="mt-3 flex flex-col sm:flex-row gap-2">
                <Button
                  className="min-h-[56px] sm:flex-1"
                  onClick={handleStartTrial}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Try again'}
                </Button>
                <Button
                  variant="outline"
                  className="min-h-[56px] sm:flex-1 border-launch-gold/40"
                  onClick={() => {
                    setCheckoutError(null);
                    document.getElementById('access-code-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  Use an access code instead
                </Button>
              </div>
            </div>
          )}

          {IS_TEST_MODE && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-xl border-2 border-launch-ember/40 bg-launch-ember/10 px-4 py-3 flex items-start gap-3"
              role="status"
              aria-live="polite"
            >
              <FlaskConical className="h-5 w-5 text-launch-ember mt-0.5 flex-shrink-0" />
              <div className="text-sm text-launch-ink">
                <p className="font-semibold">Test Mode, no real money moves</p>
                <p>Use an access code to skip payment, or use a Stripe test card below. Real cards will be declined.</p>
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 border-b border-launch-gold/30 pb-8"
          >
            <p className="font-worksans text-xs font-bold uppercase tracking-normal text-launch-teal">
              Founding Edition · 500 places
            </p>
            <h1 className="mt-4 font-instrument text-4xl leading-[1.05] text-launch-ink-deep md:text-6xl">
              Become a Founding Member.
            </h1>
            <p className="mt-5 max-w-2xl font-worksans text-lg leading-8 text-launch-ink-deep/75">
              {isTrial
                ? '£10 a month, for as long as you stay a member. Your first 14 days are free, a card is needed to start, nothing is charged for 14 days, and you can cancel any time from your account.'
                : '£10 a month, for as long as you stay a member. Your membership starts today, and you can cancel any time from your account.'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-2 gap-4 mb-8"
          >
            {plans.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                aria-pressed={selectedPlan === plan.id}
                className={`min-h-[56px] rounded-2xl border bg-launch-ivory p-7 text-left transition-all duration-300 ${
                  selectedPlan === plan.id
                    ? 'border-launch-teal shadow-[0_18px_40px_-26px_hsl(var(--launch-ink-deep)/0.6)] ring-1 ring-launch-teal'
                    : 'border-launch-gold/40 hover:border-launch-gold'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-worksans text-sm font-bold uppercase tracking-normal text-launch-ink-deep/70">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <Badge variant="outline" className="border-launch-gold/50 bg-launch-gold/15 font-worksans text-launch-ink-deep">
                      {plan.savings}
                    </Badge>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-instrument text-5xl text-launch-ink-deep">{plan.price}</span>
                  <span className="font-worksans text-launch-ink-deep/60">/{plan.interval}</span>
                </div>
                {plan.id === 'yearly' && (
                  <p className="mt-2 font-worksans text-sm text-launch-teal">£7 a month when paid yearly</p>
                )}
                {plan.id === 'monthly' && (
                  <p className="mt-2 font-worksans text-sm text-launch-ink-deep/60">Founding rate, held for life</p>
                )}
              </button>
            ))}
          </motion.div>


          {/* Access code panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card id="access-code-panel" className="bg-launch-ivory border-2 border-launch-gold/30 shadow-md mb-6">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <KeyRound className="h-5 w-5 text-launch-moss" />
                  <h3 className="font-semibold text-launch-ink">Have an access code?</h3>
                </div>
                <p className="text-sm text-launch-ink/70 mb-3">
                  Skip payment and get full access as a Founding Member.
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    value={code}
                    onChange={(e) => setCode(e.target.value.toUpperCase())}
                    placeholder="e.g. TESTER01"
                    className="uppercase tracking-wide"
                    aria-label="Access code"
                    onKeyDown={(e) => { if (e.key === 'Enter') handleRedeemCode(); }}
                  />
                  <Button
                    onClick={handleRedeemCode}
                    disabled={isRedeeming || !code.trim()}
                    className="bg-launch-teal hover:bg-[hsl(var(--launch-teal)/0.88)] text-white sm:min-w-[140px]"
                  >
                    {isRedeeming ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Redeem code'}
                  </Button>
                </div>

                {isFF && (
                  <div
                    className="mt-4 rounded-xl border-2 border-launch-moss/40 bg-launch-moss/10 px-4 py-3"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="bg-launch-gold/20 text-launch-ink border-launch-gold/40">
                        {friendsFamilyConfig.badge}
                      </Badge>
                      <span className="text-sm font-semibold text-launch-ink">
                        £{friendsFamilyConfig.price.monthly.toFixed(2)}/month
                        {' · '}£{friendsFamilyConfig.price.yearly.toFixed(0)}/year
                      </span>
                    </div>
                    <p className="text-sm text-launch-ink/70">
                      {friendsFamilyConfig.tagline}. Invite-only, {friendsFamilyConfig.maxSeats} seats in total.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={fromSetup ? 'hidden' : undefined}
          >
            <Card className="bg-launch-ivory border border-launch-gold/30 shadow-xl mb-6">
              <CardContent className="p-6">
                <h3 className="font-semibold text-launch-ink mb-4 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-launch-moss" />
                  {isTrial ? 'Everything included in my free 14 days:' : 'Everything included:'}
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-launch-moss flex-shrink-0" />
                      <span className="text-sm text-launch-ink/80">{f}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {IS_TEST_MODE && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="mb-4"
            >
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" className="w-full justify-between border-dashed border-launch-ember/40 bg-launch-ember/10 hover:bg-launch-ember/20">
                    <span className="flex items-center gap-2 text-launch-ink">
                      <FlaskConical className="h-4 w-4" />
                      Show Stripe test cards
                    </span>
                    <ChevronDown className="h-4 w-4 text-launch-ember" />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-2">
                  <Card className="bg-launch-ivory border border-launch-gold/30">
                    <CardContent className="p-4 space-y-2">
                      <p className="text-xs text-launch-ink mb-2">
                        Any future expiry date, any 3-digit CVC, any postcode. Tap to copy.
                      </p>
                      {testCards.map((c) => (
                        <button
                          key={c.number}
                          onClick={() => copyCard(c.number)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-md bg-launch-cream-light hover:bg-launch-gold/10 border border-launch-gold/30 text-left transition"
                        >
                          <div>
                            <p className="font-mono text-sm text-launch-ink">{c.number}</p>
                            <p className="text-xs text-launch-ink/50">{c.label}</p>
                          </div>
                          <Copy className="h-4 w-4 text-launch-ember" />
                        </button>
                      ))}
                    </CardContent>
                  </Card>
                </CollapsibleContent>
              </Collapsible>
            </motion.div>
          )}
        </div>
      </div>

      <div className="flex-shrink-0 px-4 py-4 pb-8 bg-launch-cream-light border-t border-launch-gold/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center max-w-3xl mx-auto"
        >
          <Button
            onClick={handleStartTrial}
            disabled={isLoading}
            className="min-h-16 w-full rounded-md bg-launch-teal px-12 font-worksans text-lg font-bold text-primary-foreground shadow-[0_18px_40px_-20px_hsl(var(--launch-ink-deep)/0.6)] hover:bg-launch-ink md:w-auto"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <CreditCard className="mr-2 h-5 w-5" />
                {isTrial ? 'Start my 7 free days' : 'Join now'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-launch-ink/50">
            <div className="flex items-center gap-1">
              <Shield className="h-4 w-4 text-launch-moss" />
              <span>SSL Secure</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-launch-moss" />
              <span>{isTrial ? 'No charge for 14 days' : 'Cancel any time'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Check className="h-4 w-4 text-launch-moss" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
