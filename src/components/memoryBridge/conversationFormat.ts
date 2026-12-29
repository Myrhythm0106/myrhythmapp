export const CONVERSATION_FORMATS = {
  everyday: { label: 'Everyday', decisions: 'What was agreed', questions: 'Still to check' },
  appointment: { label: 'Appointment', decisions: 'Advice and decisions', questions: 'Questions to take back' },
  work: { label: 'Work meeting', decisions: 'Decisions from the meeting', questions: 'Open questions' },
} as const;

export type ConversationFormat = keyof typeof CONVERSATION_FORMATS;
export function conversationFormat(value: unknown): ConversationFormat {
  return value === 'appointment' || value === 'work' ? value : 'everyday';
}

/** Personal notes stay in metadata, never in transcript or extraction context. */
export function reviewMetadata(format: unknown, notes: string) {
  return { review_format: conversationFormat(format), rough_notes: notes.trim() };
}

export function readReviewMetadata(value: unknown) {
  const metadata = value && typeof value === 'object' ? value as Record<string, unknown> : {};
  return {
    format: conversationFormat(metadata.review_format),
    notes: typeof metadata.rough_notes === 'string' ? metadata.rough_notes : '',
  };
}