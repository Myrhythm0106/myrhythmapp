export interface LibraryConversation {
  id: string;
  title: string;
  created_at: string;
  reference_code?: string | null;
  duration_seconds?: number;
}

export const CONVERSATIONS_PER_PAGE = 10;

/** One searchable part of a saved conversation, named so a match can say where it was found. */
export interface SearchSection { label: string; text: string }
export type SearchSections = Record<string, SearchSection[]>;
export interface ConversationSnippet { label: string; before: string; match: string; after: string }

export function searchTerms(search: string): string[] {
  return search.toLocaleLowerCase().split(/\s+/).filter(Boolean);
}

const SNIPPET_SIDE = 60;

/** Every word typed must appear somewhere in the conversation: title, reference or any section. */
export function matchConversation(record: LibraryConversation, sections: SearchSection[], search: string): { matches: boolean; snippet: ConversationSnippet | null } {
  const terms = searchTerms(search);
  if (terms.length === 0) return { matches: true, snippet: null };
  const heading = `${record.title} ${record.reference_code ?? ''}`.toLocaleLowerCase();
  const lowered = sections.map(section => section.text.toLocaleLowerCase());
  const matches = terms.every(term => heading.includes(term) || lowered.some(text => text.includes(term)));
  if (!matches) return { matches: false, snippet: null };
  // Show where the words were found only when the title alone does not explain the match.
  const term = terms.find(item => !heading.includes(item));
  if (!term) return { matches: true, snippet: null };
  const index = lowered.findIndex(text => text.includes(term));
  const text = sections[index].text;
  const at = lowered[index].indexOf(term);
  let start = Math.max(0, at - SNIPPET_SIDE);
  let end = Math.min(text.length, at + term.length + SNIPPET_SIDE);
  if (start > 0) { const space = text.indexOf(' ', start); if (space >= 0 && space < at) start = space + 1; }
  if (end < text.length) { const space = text.lastIndexOf(' ', end); if (space > at + term.length) end = space; }
  const tidy = (value: string) => value.replace(/\s+/g, ' ');
  return { matches: true, snippet: {
    label: sections[index].label,
    before: `${start > 0 ? '… ' : ''}${tidy(text.slice(start, at))}`,
    match: text.slice(at, at + term.length),
    after: `${tidy(text.slice(at + term.length, end))}${end < text.length ? ' …' : ''}`,
  } };
}

export function filterConversations<T extends LibraryConversation>(records: T[], search: string, from: string, until: string, sections: SearchSections = {}): T[] {
  return records.filter(record => {
    const date = new Date(record.created_at);
    const localDay = Number.isNaN(date.getTime()) ? '' : `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return matchConversation(record, sections[record.id] ?? [], search).matches
      && (!from || localDay >= from) && (!until || localDay <= until);
  }).sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** Builds the searchable parts of each conversation. Words from a removed transcript are never included. */
export function buildSearchSections(
  recordings: Array<{ id: string; notes?: string | null; transcription?: string | null }>,
  meetings: Array<{ id: string; recording_id: string | null; transcript: string | null; transcript_deleted_at: string | null }>,
  actions: Array<{ meeting_recording_id: string | null; action_text: string | null }>,
): SearchSections {
  const result: SearchSections = {};
  for (const recording of recordings) {
    const mine = meetings.filter(meeting => meeting.recording_id === recording.id);
    const ids = new Set(mine.map(meeting => meeting.id));
    const removed = mine.some(meeting => meeting.transcript_deleted_at);
    const sections: SearchSection[] = [];
    for (const action of actions) if (action.action_text && action.meeting_recording_id && ids.has(action.meeting_recording_id)) sections.push({ label: 'Next step', text: action.action_text });
    if (recording.notes) sections.push({ label: 'My notes', text: recording.notes });
    if (!removed) {
      const spoken = mine.map(meeting => meeting.transcript).filter(Boolean) as string[];
      if (spoken.length === 0 && recording.transcription) spoken.push(recording.transcription);
      for (const text of spoken) sections.push({ label: 'What was said', text });
    }
    result[recording.id] = sections;
  }
  return result;
}

export function conversationMonth(createdAt: string): string {
  const date = new Date(createdAt);
  return Number.isNaN(date.getTime()) ? 'Date unavailable' : date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}