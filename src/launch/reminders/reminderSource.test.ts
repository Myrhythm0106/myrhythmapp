import { describe, expect, it, vi } from 'vitest';
vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));
import { loadReminderSource } from './reminderSource';
function fake(signedIn: boolean, action: any, meeting: any) {
  const reads: string[] = [];
  const db: any = {
    auth: { getUser: async () => ({ data: { user: signedIn ? { id: 'user' } : null } }) },
    from: (table: string) => ({ select: (cols: string) => {
      reads.push(`${table}:${cols}`);
      return { eq: () => ({ maybeSingle: async () => ({ data: table === 'extracted_actions' ? action : meeting, error: null }) }) };
    } }),
  };
  return { db, reads };
}
const action = { id: 'a', meeting_recording_id: 'm', source_quote: 'Original words', reference_code: 'MB-TEST' };
const meeting = { id: 'm', created_at: '2026-06-02', transcript_deleted_at: null };
describe('reminder context access', () => {
  it('does not read any conversation while signed out', async () => {
    const f = fake(false, action, meeting);
    expect(await loadReminderSource('a', f.db)).toBeNull();
    expect(f.reads).toEqual([]);
  });
  it('shows an accessible linked source without fetching the transcript at a glance', async () => {
    const f = fake(true, action, meeting);
    expect(await loadReminderSource('a', f.db)).toMatchObject({ actionId: 'a', meetingId: 'm', quote: 'Original words' });
    expect(f.reads[1]).toBe('meeting_recordings:id,created_at,transcript_deleted_at');
  });
  it('never carries an excerpt after the transcript is removed', async () => {
    const f = fake(true, action, { ...meeting, transcript_deleted_at: '2026-06-03' });
    expect(await loadReminderSource('a', f.db)).toMatchObject({ quote: null });
  });
  it.each([null, { ...action, meeting_recording_id: null }])('hides unavailable or unlinked actions', async a => {
    const f = fake(true, a, meeting);
    expect(await loadReminderSource('a', f.db)).toBeNull();
    expect(f.reads).toHaveLength(1);
  });
  it('hides conversations not returned by the access-checked client', async () => {
    const f = fake(true, action, null);
    expect(await loadReminderSource('a', f.db)).toBeNull();
  });
});
