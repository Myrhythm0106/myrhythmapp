import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { useAuth } from '@/hooks/useAuth';
import { ActionOrigin } from '@/components/memoryBridge/ActionOrigin';
import { loadReminderSource } from './reminderSource';

export function ReminderOrigin({ actionId }: { actionId: string }) {
  const { user } = useAuth();
  const { data } = useQuery({
    queryKey: ['reminder-source', user?.id, actionId],
    enabled: Boolean(user),
    queryFn: () => loadReminderSource(actionId),
  });
  if (!user || !data) return null;
  const date = new Date(data.date);
  return <div className="mt-3 border-t border-border pt-3">
    {!Number.isNaN(date.getTime()) && <p className="text-base text-muted-foreground">From your conversation on {format(date, 'EEEE d MMMM')}</p>}
    <ActionOrigin meetingId={data.meetingId} actionId={data.actionId} quote={data.quote} referenceCode={data.referenceCode} />
  </div>;
}
