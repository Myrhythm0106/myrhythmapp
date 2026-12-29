// One-off pass: finds the original words for steps saved before they were kept.
// Only the private scheduler may call this. Words are saved only when found in the transcript word for word.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.23.8';
import { streamResponse } from 'npm:@lovable.dev/ai-gateway@0.4.1';
import type {} from '../_shared/ai-gateway/models.d.ts';
import { verifiedQuote } from '../extract-acts-incremental/sourceQuote.ts';

const bodySchema = z.object({ limit: z.number().int().min(1).max(5).default(3), offset: z.number().int().min(0).default(0) });
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const INSTRUCTIONS = `You receive a transcript and a numbered list of next steps that were drawn from it.
For each step, copy the one passage of the transcript it came from, exactly as written, word for word, at most two sentences.
Never paraphrase, tidy or correct the words. If no single passage clearly led to the step, return an empty string for it.
Reply as JSON.`;

async function quotesFor(transcript: string, steps: string[]): Promise<string[]> {
  const stream = await streamResponse({
    model: 'openai/gpt-6-astra',
    reasoning: { effort: 'low' },
    instructions: INSTRUCTIONS,
    input: [{ role: 'user', content: `TRANSCRIPT:\n${transcript.slice(0, 120000)}\n\nSTEPS:\n${steps.map((s, i) => `[${i}] ${s}`).join('\n')}\n\nReturn the passages as JSON.` }],
    text: {
      format: {
        type: 'json_schema', name: 'source_quotes', strict: true,
        schema: {
          type: 'object', additionalProperties: false, required: ['quotes'],
          properties: {
            quotes: {
              type: 'array',
              items: {
                type: 'object', additionalProperties: false, required: ['index', 'quote'],
                properties: { index: { type: 'integer' }, quote: { type: 'string' } },
              },
            },
          },
        },
      },
    },
  });
  let text = '';
  for await (const event of stream) if (event.type === 'response.output_text.delta') text += event.delta;
  const out = steps.map(() => '');
  for (const q of (JSON.parse(text).quotes ?? []) as { index: number; quote: string }[]) {
    if (Number.isInteger(q.index) && q.index >= 0 && q.index < out.length) out[q.index] = q.quote;
  }
  return out;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token = req.headers.get('x-reminder-scheduler') ?? '';
  const { data: allowed } = token ? await supabase.rpc('verify_reminder_scheduler', { p_token: token }) : { data: false };
  if (allowed !== true) return json({ error: 'Unauthorised' }, 401);

  let raw: unknown = {};
  try { raw = await req.json(); } catch { /* empty body is fine */ }
  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
  const { limit, offset } = parsed.data;

  const { data: rows, error } = await supabase
    .from('extracted_actions')
    .select('id, meeting_recording_id, action_text')
    .is('source_quote', null)
    .not('meeting_recording_id', 'is', null)
    .limit(1000);
  if (error) return json({ error: 'Could not read steps' }, 500);

  const byMeeting = new Map<string, { id: string; action_text: string }[]>();
  for (const r of rows ?? []) byMeeting.set(r.meeting_recording_id, [...(byMeeting.get(r.meeting_recording_id) ?? []), r]);
  const meetingIds = [...byMeeting.keys()].sort().slice(offset, offset + limit);

  let matched = 0, empty = 0, skipped = 0;
  await Promise.all(meetingIds.map(async (meetingId) => {
    const steps = byMeeting.get(meetingId)!;
    try {
      const { data: meeting } = await supabase
        .from('meeting_recordings').select('transcript, transcript_deleted_at').eq('id', meetingId).maybeSingle();
      if (!meeting?.transcript || meeting.transcript_deleted_at) { skipped += steps.length; return; }
      const quotes = await quotesFor(meeting.transcript, steps.map(s => s.action_text));
      for (let i = 0; i < steps.length; i++) {
        const quote = verifiedQuote(quotes[i], meeting.transcript);
        if (!quote) { empty++; continue; }
        const { error: saveError } = await supabase.from('extracted_actions').update({ source_quote: quote }).eq('id', steps[i].id);
        if (saveError) empty++; else matched++;
      }
    } catch (e) {
      console.error('backfill-source-quotes meeting failed', meetingId, e instanceof Error ? e.message : String(e));
      skipped += steps.length;
    }
  }));

  return json({ meetings: meetingIds.length, total_meetings: byMeeting.size, matched, empty, skipped });
});
