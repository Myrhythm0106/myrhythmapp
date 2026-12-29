/** Rules for reminders on conversation steps. Pure, so the app's tests can check them. */
export interface StepState { status: string | null; archived_at: string | null }
export interface DiaryState { id: string; status: string | null; reminder_status: string | null }

const CLOSED_STEP = ['done', 'completed', 'cancelled'];
const CLOSED_DIARY_ANSWER = ['done', 'let_go', 'cancelled'];
/** A reminder this late is retired quietly: the step stays in Still open, with no pile of late notices. */
export const STALE_AFTER_MS = 24 * 60 * 60 * 1000;

export const diaryClosed = (e: DiaryState) =>
  CLOSED_STEP.includes((e.status ?? '').toLowerCase()) || CLOSED_DIARY_ANSWER.includes((e.reminder_status ?? '').toLowerCase());

/** Done, let go or archived anywhere in the app means no more reminders. A due date alone does not. */
export function isFinished(step: StepState | null, diary: DiaryState[]): boolean {
  return !step || !!step.archived_at || CLOSED_STEP.includes((step.status ?? '').toLowerCase()) || diary.some(diaryClosed);
}

export function decide(dueAt: string, step: StepState | null, diary: DiaryState[], now: Date): 'send' | 'retire' {
  if (isFinished(step, diary)) return 'retire';
  return now.getTime() - new Date(dueAt).getTime() > STALE_AFTER_MS ? 'retire' : 'send';
}

/** The diary item the reminder's Done and Later answers act on. */
export function openDiaryId(diary: DiaryState[]): string | undefined {
  return diary.find(e => !diaryClosed(e) && (e.status ?? '') !== 'carried')?.id;
}

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`;
export function whenLine(offsetDays: number): string {
  if (offsetDays < 0) return `Due in ${days(Math.abs(offsetDays))}`;
  return offsetDays === 0 ? 'Due today' : `Still open, ${days(offsetDays)} past its date`;
}
