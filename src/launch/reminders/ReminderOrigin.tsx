import { useQuery } from '@tanstack/react-query';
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
  // The reminder itself comes first; where it came from stays folded until asked for.
  return <div className="mt-2">
    <ActionOrigin meetingId={data.meetingId} actionId={data.actionId} quote={data.quote} referenceCode={data.referenceCode} />
  </div>;
}
