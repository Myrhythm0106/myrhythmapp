import { reviewGroup } from '@/components/memoryBridge/review/reviewGroups';

/** One write-up per conversation: what was said and my own notes, each line labelled by where it came from. */
export interface WriteUpPoint { text: string; source: 'said' | 'my_notes'; quote: string | null }
export interface SummaryCard { summary: string; keyPoints: WriteUpPoint[]; generatedAt: string | null; notesIncluded: boolean }

export function readSummaryCard(value: unknown): SummaryCard | null {
  if (!value || typeof value !== 'object') return null;
  const card = value as Record<string, unknown>;
  if (typeof card.summary !== 'string' || !card.summary.trim()) return null;
  const points = Array.isArray(card.key_points) ? card.key_points : [];
  return {
    summary: card.summary.trim(),
    keyPoints: points.flatMap((point): WriteUpPoint[] => {
      if (!point || typeof point !== 'object') return [];
      const p = point as Record<string, unknown>;
      if (typeof p.text !== 'string' || !p.text.trim()) return [];
      return [{
        text: p.text.trim(),
        source: p.source === 'my_notes' ? 'my_notes' : 'said',
        quote: typeof p.quote === 'string' && p.quote.trim() ? p.quote.trim() : null,
      }];
    }),
    generatedAt: typeof card.generated_at === 'string' ? card.generated_at : null,
    notesIncluded: card.notes_included === true,
  };
}

export interface StepRow {
  id: string;
  action_text: string;
  status?: string | null;
  archived_at?: string | null;
  category?: string | null;
  confidence_score?: number | null;
  extraction_method?: string | null;
  scheduled_date?: string | null;
  completion_date?: string | null;
}

export type StepState = 'open' | 'done' | 'set_aside';
export function stepState(step: Pick<StepRow, 'status' | 'archived_at'>): StepState {
  if (step.status === 'done' || step.status === 'completed') return 'done';
  if (step.status === 'rejected' || step.archived_at) return 'set_aside';
  return 'open';
}

/**
 * Steps I can call mine: clearly said, added by me, or ones I already acted on.
 * A suggestion I never picked up is not listed as something I agreed to.
 */
export function ownSteps(actions: StepRow[]): StepRow[] {
  return actions.filter(action => {
    if (stepState(action) === 'set_aside') return false;
    const group = reviewGroup(action);
    if (group === 'guidance') return false;
    return group === 'steps' || action.status === 'scheduled' || stepState(action) === 'done';
  });
}

export function guidance(actions: StepRow[]): StepRow[] {
  return actions.filter(action => stepState(action) !== 'set_aside' && reviewGroup(action) === 'guidance');
}

/** A short brief before the next conversation, built only from saved steps, so it still works once the words are removed. */
export function prepareBrief(actions: StepRow[]) {
  const steps = ownSteps(actions);
  const open = steps.filter(step => stepState(step) === 'open')
    .sort((a, b) => (a.scheduled_date || '9999').localeCompare(b.scheduled_date || '9999'));
  const done = steps.filter(step => stepState(step) === 'done');
  const line = steps.length === 0
    ? 'No steps were saved from this conversation.'
    : open.length === 0
      ? `All ${done.length} ${done.length === 1 ? 'step is' : 'steps are'} done.`
      : `${open.length} still open, ${done.length} done.`;
  return { open, done, total: steps.length, line };
}

const day = (value?: string | null) => {
  if (!value) return '';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

export function stepLine(step: StepRow): string {
  const state = stepState(step);
  if (state === 'done') return `Done: ${step.action_text}`;
  const when = step.status === 'scheduled' && day(step.scheduled_date) ? ` (in my Diary for ${day(step.scheduled_date)})` : '';
  return `To do: ${step.action_text}${when}`;
}

export interface WriteUpInput {
  title: string;
  dateLabel?: string;
  card: SummaryCard | null;
  actions: StepRow[];
  notes?: string;
  /** Only passed when the words still exist and I chose to include them. */
  fullWords?: string | null;
}

/** The tidy document used for Copy and Send by email. Full words stay out unless chosen. */
export function writeUpText({ title, dateLabel, card, actions, notes, fullWords }: WriteUpInput): string {
  const parts: string[] = [title.trim() || 'My conversation'];
  if (dateLabel) parts.push(dateLabel);
  if (card) parts.push('', 'Summary', card.summary);
  const steps = ownSteps(actions);
  if (steps.length) parts.push('', 'What I was asked or agreed to do', ...steps.map(step => `- ${stepLine(step)}`));
  if (card?.keyPoints.length) {
    parts.push('', 'Key points', ...card.keyPoints.map(point => `- ${point.text}${point.source === 'my_notes' ? ' (from my notes)' : ''}`));
  }
  const keep = guidance(actions);
  if (keep.length) parts.push('', 'Good to know', ...keep.map(item => `- ${item.action_text}`));
  if (notes?.trim() && !card?.notesIncluded) parts.push('', 'My notes', notes.trim());
  if (fullWords?.trim()) parts.push('', 'Full words', fullWords.trim());
  parts.push('', 'Sent from MyRhythm');
  return parts.join('\n');
}
