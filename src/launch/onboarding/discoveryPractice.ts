import { useEffect, useState } from 'react';

/** Fixed fictional Friday after the project's 3 June 2026 sample anchor. */
export const PRACTICE_TODAY = '2026-06-05';
export interface PracticeTask {
  date: string; time: string; done: boolean; scheduled: boolean;
  shared: boolean; stage: number; owner: number; reminderOpen: boolean;
}
export interface PracticeState { version: 1; task: PracticeTask; before: PracticeTask | null }
const PREFIX = 'myrhythm_practice_';
export function initialPractice(time: string): PracticeState {
  return { version: 1, task: { date: PRACTICE_TODAY, time, done: false, scheduled: false, shared: false, stage: 0, owner: 0, reminderOpen: false }, before: null };
}
export function nextPracticeDay(date: string): string {
  const day = new Date(`${date}T12:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}
function validTask(task: any): task is PracticeTask {
  if (!task || !/^\d{4}-\d{2}-\d{2}$/.test(task.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(task.time)) return false;
  const date = new Date(`${task.date}T12:00:00Z`);
  return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === task.date &&
    ['done', 'scheduled', 'shared', 'reminderOpen'].every(key => typeof task[key] === 'boolean') &&
    Number.isInteger(task.stage) && task.stage >= 0 && task.stage <= 4 && (task.owner === 0 || task.owner === 1);
}
export function readPractice(key: string, time: string): PracticeState {
  try {
    const stored = JSON.parse(localStorage.getItem(PREFIX + key) || 'null');
    if (stored?.version === 1 && validTask(stored.task) && (stored.before === null || validTask(stored.before))) return stored;
  } catch { /* The practice remains usable without storage. */ }
  return initialPractice(time);
}
export function writePractice(key: string, state: PracticeState): boolean {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(state)); return true; } catch { return false; }
}
export function clearDiscoveryPractice() {
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith(PREFIX + 'discover:')) localStorage.removeItem(key);
    }
  } catch { /* Storage can be unavailable. */ }
}
export function changePractice(state: PracticeState, patch: Partial<PracticeTask>): PracticeState {
  return { version: 1, before: { ...state.task }, task: { ...state.task, ...patch } };
}
export function undoPractice(state: PracticeState): PracticeState {
  return state.before ? { version: 1, task: { ...state.before, stage: state.task.stage, reminderOpen: state.task.reminderOpen }, before: null } : state;
}
export function practiceDayLabel(date: string): string {
  if (date === PRACTICE_TODAY) return 'Today';
  if (date === nextPracticeDay(PRACTICE_TODAY)) return 'Tomorrow';
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}
export function practiceDateLabel(date: string): string {
  return new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}
export function practiceSource(person: string): string { return `From your ${person === 'the nurse' ? 'call' : 'conversation'} with ${person} on Tuesday.`; }
export function usePractice(key: string, time: string) {
  const [state, setState] = useState(() => readPractice(key, time));
  const [saved, setSaved] = useState<boolean | null>(null);
  useEffect(() => { setSaved(writePractice(key, state)); }, [key, state]);
  return {
    state, saved,
    change: (patch: Partial<PracticeTask>) => setState(current => changePractice(current, patch)),
    visitStage: (stage: number) => setState(current => ({ ...current, task: { ...current.task, stage } })),
    showReminder: (reminderOpen: boolean) => setState(current => current.task.reminderOpen === reminderOpen ? current : ({ ...current, task: { ...current.task, reminderOpen } })),
    undo: () => setState(undoPractice),
  };
}
export type PracticeController = ReturnType<typeof usePractice>;
