import React, { useState } from 'react';
import { LaunchLayout } from '@/components/launch/LaunchLayout';
import { LaunchHeroBand } from '@/components/launch/LaunchHeroBand';
import { LaunchCard } from '@/components/launch/LaunchCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Button } from '@/components/ui/button';
import {
  Users, UserPlus, Stethoscope, Home, User, HeartHandshake,
  Loader2, Mail, Clock, CheckCircle2, XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAccountabilitySystem, SupportCircleMember } from '@/hooks/use-accountability-system';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { SimpleInviteForm } from '@/components/support-circle/SimpleInviteForm';
import { DiaryAccessControl } from '@/components/support-circle/DiaryAccessControl';
import { Link } from 'react-router-dom';

const roleMeta: Record<string, { label: string; Icon: React.ElementType; badge: string }> = {
  viewer:    { label: 'Viewer',    Icon: User,          badge: 'bg-muted text-muted-foreground' },
  supporter: { label: 'Supporter', Icon: HeartHandshake, badge: 'bg-rose-100 text-rose-700' },
  caregiver: { label: 'Caregiver', Icon: Home,          badge: 'bg-brand-emerald-100 text-brand-emerald-700' },
  medical:   { label: 'Medical',   Icon: Stethoscope,   badge: 'bg-blue-100 text-blue-700' },
};

function statusPill(status: SupportCircleMember['status']) {
  switch (status) {
    case 'active':
      return { label: 'Active', className: 'bg-brand-emerald-100 text-brand-emerald-700', Icon: CheckCircle2 };
    case 'pending':
      return { label: 'Pending invite', className: 'bg-launch-gold/20 text-launch-ink', Icon: Clock };
    case 'expired':
      return { label: 'Expired', className: 'bg-muted text-muted-foreground', Icon: XCircle };
    case 'revoked':
      return { label: 'Revoked', className: 'bg-muted text-muted-foreground', Icon: XCircle };
    default:
      return { label: status, className: 'bg-muted text-muted-foreground', Icon: Clock };
  }
}

export default function LaunchSupportCircle() {
  const { supportCircle, isLoading, loadSupportCircle } = useAccountabilitySystem() as any;
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'team' | 'invite'>('team');
  const [removingId, setRemovingId] = useState<string | null>(null);

  const active = supportCircle.filter((m: SupportCircleMember) => m.status === 'active');
  const pending = supportCircle.filter((m: SupportCircleMember) => m.status === 'pending');

  const handleRemove = async (id: string) => {
    if (!user) return;
    setRemovingId(id);
    try {
      const { error } = await supabase
        .from('support_circle_members')
        .update({ status: 'revoked', invitation_token: null })
        .eq('id', id)
        .eq('user_id', user.id);
      if (error) throw error;
      toast.success('Removed from your circle');
      if (typeof loadSupportCircle === 'function') await loadSupportCircle();
    } catch (err) {
      console.error(err);
      toast.error('Could not remove that person');
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <LaunchLayout>
      <LaunchHeroBand
        eyebrow="Reconnect"
        title="Support Circle"
        subtitle="Invite someone you trust, if you want. You choose what they see and can stop sharing any time."
      />

      <div className="launch-first-use max-w-3xl mx-auto px-4 md:px-8 py-6 md:py-10 pb-24">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'team' | 'invite')} className="mb-24">
        <TabsList className="grid grid-cols-2 mb-6 h-auto p-1 bg-launch-ink/5 rounded-2xl">
          <TabsTrigger value="team" className="rounded-xl data-[state=active]:bg-launch-ivory data-[state=active]:text-launch-ink data-[state=active]:shadow-sm">
            <Users className="h-4 w-4 mr-2" />
            My circle {supportCircle.length > 0 && `(${supportCircle.length})`}
          </TabsTrigger>
          <TabsTrigger value="invite" className="rounded-xl data-[state=active]:bg-launch-ivory data-[state=active]:text-launch-ink data-[state=active]:shadow-sm">
            <UserPlus className="h-4 w-4 mr-2" />
            Invite someone
          </TabsTrigger>
        </TabsList>


        <TabsContent value="team" className="space-y-3">
          <Link to="/launch/circle-diary" className="flex min-h-[56px] items-center justify-between rounded-2xl border border-launch-gold/30 bg-launch-ivory/80 px-4 text-base font-semibold text-launch-ink hover:bg-launch-cream">
            Diaries shared with me <span aria-hidden="true">→</span>
          </Link>
          {isLoading ? (
            <LaunchCard variant="glass" className="p-8 text-center">
              <Loader2 className="h-6 w-6 animate-spin mx-auto text-brand-emerald-600 mb-2" />
              <p className="text-sm text-muted-foreground">Loading your circle…</p>
            </LaunchCard>
          ) : supportCircle.length === 0 ? (
            <LaunchCard variant="glass" className="p-8 text-center">
              <Users className="h-10 w-10 mx-auto text-muted-foreground/60 mb-3" />
              <h2 className="text-xl font-semibold text-muted-foreground mb-1">Your circle is optional</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Invite a family member, friend, carer or clinician. You decide what they can see.
              </p>
              <Button onClick={() => setActiveTab('invite')}>
                <UserPlus className="h-4 w-4 mr-2" />
                Invite someone
              </Button>
            </LaunchCard>
          ) : (
            <>
              {pending.length > 0 && (
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-launch-ink mb-2 mt-1">
                    Pending invitations
                  </p>
                  <div className="space-y-2">
                    {pending.map((m) => {
                      const meta = roleMeta[m.role] ?? roleMeta.viewer;
                      const RoleIcon = meta.Icon;
                      const pill = statusPill(m.status);
                      const PillIcon = pill.Icon;
                      return (
                        <LaunchCard key={m.id} variant="glass" className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-full bg-launch-gold/10 border border-launch-gold/40 flex items-center justify-center text-sm font-semibold text-launch-ink">
                              {(m.member_name || '?').slice(0, 2).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-foreground break-words">{m.member_name}</p>
                              <p className="text-sm text-muted-foreground flex items-center gap-1 break-all">
                                <Mail className="h-3 w-3" /> {m.member_email}
                              </p>
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                <span className={cn('text-[10px] px-2 py-0.5 rounded-full inline-flex items-center gap-1', meta.badge)}>
                                  <RoleIcon className="h-3 w-3" /> {meta.label}
                                </span>
                                <span className={cn('text-[10px] px-2 py-0.5 rounded-full inline-flex items-center gap-1', pill.className)}>
                                  <PillIcon className="h-3 w-3" /> {pill.label}
                                </span>
                                {m.relationship && (
                                  <span className="text-base text-muted-foreground">· {m.relationship}</span>
                                )}
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRemove(m.id)}
                              disabled={removingId === m.id}
                              className="min-h-14 px-4 text-base text-muted-foreground hover:text-destructive"
                            >
                              {removingId === m.id ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Cancel'}
                            </Button>
                          </div>
                        </LaunchCard>
                      );
                    })}
                  </div>
                </div>
              )}

              {active.length > 0 && (
                <div className={pending.length > 0 ? 'mt-4' : ''}>
                  <p className="text-sm font-semibold uppercase tracking-wide text-brand-emerald-700 mb-2">
                    Active members
                  </p>
                  <div className="space-y-2">
                    {active.map((m) => {
                      const meta = roleMeta[m.role] ?? roleMeta.viewer;
                      const RoleIcon = meta.Icon;
                      const perms = Object.entries(m.permissions || {})
                        .filter(([k, v]) => !!v && k !== 'diary' && k !== 'calendar')
                        .map(([k]) => k);
                      return (
                        <LaunchCard key={m.id} variant="glass" className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-emerald-100 to-brand-teal-100 flex items-center justify-center text-sm font-semibold text-brand-emerald-800">
                              {(m.member_name || '?').slice(0, 2).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-foreground break-words">{m.member_name}</p>
                              {m.member_email && (
                                <p className="text-sm text-muted-foreground flex items-center gap-1 break-all">
                                  <Mail className="h-3 w-3" /> {m.member_email}
                                </p>
                              )}
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                <span className={cn('text-[10px] px-2 py-0.5 rounded-full inline-flex items-center gap-1', meta.badge)}>
                                  <RoleIcon className="h-3 w-3" /> {meta.label}
                                </span>
                                {m.relationship && (
                                  <span className="text-base text-muted-foreground">· {m.relationship}</span>
                                )}
                                {perms.length > 0 && (
                                  <span className="text-base text-muted-foreground">
                                    · Access: {perms.join(', ')}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleRemove(m.id)}
                              disabled={removingId === m.id}
                              className="min-h-14 px-4 text-base text-muted-foreground hover:text-destructive"
                            >
                              {removingId === m.id ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Remove'}
                            </Button>
                          </div>
                          <DiaryAccessControl memberId={m.id} memberName={m.member_name || 'them'} permissions={(m.permissions ?? null) as Record<string, unknown> | null} onSaved={() => typeof loadSupportCircle === 'function' && loadSupportCircle()} />
                        </LaunchCard>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </TabsContent>

        <TabsContent value="invite">
          <SimpleInviteForm />
          <p className="text-sm text-center text-launch-ink/70 mt-4">
            Invitations expire in 48 hours. Your circle member decides whether to accept.
          </p>
        </TabsContent>
      </Tabs>
      </div>
    </LaunchLayout>
  );
}

