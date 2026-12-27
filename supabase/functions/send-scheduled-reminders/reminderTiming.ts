/**
 * Minutes before the diary time that a saved reminder timing means, or null when unknown.
 * Accepts both saved formats: "15_minutes" (conversation steps) and "15_minutes_before" (older reminders).
 */
export function leadMinutes(label: string): number | null {
  const m = /^(\d+)_(minute|hour|day)s?(?:_before)?$/.exec(label ?? "");
  if (!m) return null;
  const n = Number(m[1]);
  if (!n) return null;
  return n * (m[2] === "minute" ? 1 : m[2] === "hour" ? 60 : 1440);
}

/**
 * Whether a reminder should go out now. Under a day: any time from its lead until the item starts,
 * so a missed check retries. A day or more: only in its first hour, so a late-added item does not fire at once.
 */
export function isReminderDue(label: string, minutesUntil: number): boolean {
  const lead = leadMinutes(label);
  if (lead === null || minutesUntil <= 0 || minutesUntil > lead) return false;
  return lead < 1440 ? true : minutesUntil > lead - 60;
}
