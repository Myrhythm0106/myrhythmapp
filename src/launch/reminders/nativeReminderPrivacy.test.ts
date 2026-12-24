import { describe, expect, it, vi } from 'vitest';
const { schedule } = vi.hoisted(() => ({ schedule: vi.fn().mockResolvedValue(undefined) }));
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => true } }));
vi.mock('@capacitor/push-notifications', () => ({ PushNotifications: {} }));
vi.mock('@capacitor/local-notifications', () => ({ LocalNotifications: { schedule } }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));
import { pushNotificationService } from '@/services/pushNotifications';
describe('native reminder privacy', () => {
  it('does not put conversation names, titles or quotes on the lock screen', async () => {
    await pushNotificationService.scheduleLocalNotification({ title: 'Private nurse meeting', body: 'Private quoted agreement', data: { reminderId: 'r1' } });
    const alert = schedule.mock.calls[0][0].notifications[0];
    expect(alert.title).toBe('MyRhythm reminder');
    expect(alert.body).toBe('Open MyRhythm to see the details. Done, later or not today. You choose.');
    expect(alert.body + alert.title).not.toContain('Private');
    expect(alert.extra).toEqual({ reminderId: 'r1' });
  });
});
