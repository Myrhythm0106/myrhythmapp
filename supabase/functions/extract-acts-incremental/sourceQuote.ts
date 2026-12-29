/** Original words are kept only when they appear in the transcript word for word. Pure, so the app's tests can check it. */
const norm = (t: string) =>
  ` ${t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim()} `;

export function verifiedQuote(quote: unknown, transcript: string | null | undefined): string | null {
  if (typeof quote !== 'string' || !transcript) return null;
  const clean = quote.trim().replace(/^["'\u201C\u201D\u2018\u2019]+|["'\u201C\u201D\u2018\u2019]+$/g, '').trim();
  if (clean.length > 400) return null;
  const wanted = norm(clean);
  if (wanted.trim().split(' ').length < 3) return null;
  return norm(transcript).includes(wanted) ? clean : null;
}
