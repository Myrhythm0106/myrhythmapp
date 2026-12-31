import { describe, expect, it } from 'vitest';
import { buildSearchSections, filterConversations, matchConversation } from './conversationLibrary';

const physio = { id: 'a', title: 'Tuesday call', created_at: '2026-06-02T10:00:00Z', reference_code: 'MB-260602-01' };
const work = { id: 'b', title: 'Team catch up', created_at: '2026-06-03T10:00:00Z', reference_code: 'MB-260603-01' };
const meetings = [
  { id: 'm1', recording_id: 'a', transcript: 'The nurse said the scan is booked for Friday morning at the clinic.', transcript_deleted_at: null },
  { id: 'm2', recording_id: 'b', transcript: 'We talked about the budget and the scan of the contract.', transcript_deleted_at: '2026-06-04T00:00:00Z' },
];
const actions = [{ meeting_recording_id: 'm1', action_text: 'Call the physio to confirm Thursday' }];
const sections = buildSearchSections([{ id: 'a', notes: 'Ask about tablets' }, { id: 'b', notes: null }], meetings, actions);

describe('searching inside saved conversations', () => {
  it('finds a conversation by one remembered word that is not in the title', () => {
    expect(filterConversations([physio, work], 'physio', '', '', sections).map(r => r.id)).toEqual(['a']);
    expect(filterConversations([physio, work], 'tablets', '', '', sections).map(r => r.id)).toEqual(['a']);
  });

  it('never matches words from a transcript that was removed', () => {
    expect(filterConversations([physio, work], 'budget', '', '', sections)).toEqual([]);
    expect(filterConversations([physio, work], 'scan', '', '', sections).map(r => r.id)).toEqual(['a']);
  });

  it('still finds by title and reference code, and needs every word typed', () => {
    expect(filterConversations([physio, work], 'mb-260603', '', '', sections).map(r => r.id)).toEqual(['b']);
    expect(filterConversations([physio, work], 'tuesday scan', '', '', sections).map(r => r.id)).toEqual(['a']);
    expect(filterConversations([physio, work], 'tuesday budget', '', '', sections)).toEqual([]);
  });

  it('says where the word was found, with the word itself picked out', () => {
    const found = matchConversation(physio, sections.a, 'SCAN').snippet;
    expect(found).toMatchObject({ label: 'What was said', match: 'scan' });
    expect(`${found!.before}${found!.match}${found!.after}`).toContain('the scan is booked for Friday');
    expect(matchConversation(physio, sections.a, 'physio').snippet?.label).toBe('Next step');
    expect(matchConversation(physio, sections.a, 'tuesday').snippet).toBeNull();
  });
});
