// Short notes of what has been said so far, asked for while a recording continues.
// Nothing is stored here: the words arrive from the signed-in person's own screen
// and only the short points are returned.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.23.8';
import { GatewayError, streamResponse } from 'npm:@lovable.dev/ai-gateway@0.4.1';
import type {} from '../_shared/ai-gateway/models.d.ts';

const bodySchema = z.object({
  segments: z.array(z.object({ id: z.number().int().nonnegative(), text: z.string().min(1).max(4000) })).min(1).max(300),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const INSTRUCTIONS = `You help someone follow a conversation that is still happening.
You receive numbered passages of live speech-to-text, which may contain mistakes.
Return up to five short key points from these passages only, in the order they were said.
Rules:
- Plain British English, at most 18 words per point, no jargon.
- Use only what the passages say. Never add advice, medical opinion, or anything not said.
- Do not call anything agreed, promised or decided unless those words were spoken.
- Put requests, dates, times, names and questions put to the listener first, because they may need to respond.
- Every point lists the passage numbers it came from in source_ids. No source, no point.
- If nothing worth noting was said, return an empty list.
Reply as JSON.`;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return json({ error: 'Sign in to use notes while recording.' }, 401);
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return json({ error: 'Sign in again to use notes while recording.' }, 401);

  let raw: unknown;
  try { raw = await req.json(); } catch { return json({ error: 'Invalid request' }, 400); }
  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) return json({ error: 'Invalid request', fields: parsed.error.flatten().fieldErrors }, 400);

  // Keep the newest words if a very long stretch arrives at once.
  let total = 0;
  const kept: typeof parsed.data.segments = [];
  for (const segment of [...parsed.data.segments].reverse()) {
    total += segment.text.length;
    if (total > 24000) break;
    kept.unshift(segment);
  }
  const passages = kept.map(s => `[${s.id}] ${s.text}`).join('\n');

  try {
    const stream = await streamResponse({
      model: 'openai/gpt-6-astra',
      reasoning: { effort: 'low' },
      instructions: INSTRUCTIONS,
      input: [{ role: 'user', content: `Passages so far:\n${passages}\n\nReturn the key points as JSON.` }],
      text: {
        format: {
          type: 'json_schema',
          name: 'key_points',
          strict: true,
          schema: {
            type: 'object',
            additionalProperties: false,
            required: ['points'],
            properties: {
              points: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  required: ['text', 'source_ids'],
                  properties: {
                    text: { type: 'string' },
                    source_ids: { type: 'array', items: { type: 'integer' } },
                  },
                },
              },
            },
          },
        },
      },
    });

    let text = '';
    let completed = false;
    for await (const event of stream) {
      if (event.type === 'response.output_text.delta') text += event.delta;
      if (event.type === 'response.completed') completed = true;
    }
    if (!completed) return json({ error: 'Notes were not finished. Recording is not affected.' }, 502);

    const result = JSON.parse(text) as { points?: unknown };
    return json({ points: Array.isArray(result.points) ? result.points : [] });
  } catch (error) {
    if (error instanceof GatewayError) {
      console.error('live-key-points gateway error', error.code, error.httpStatus, error.ids);
      const status = error.httpStatus === 402 || error.httpStatus === 429 ? error.httpStatus : 502;
      return json({ error: 'Notes are unavailable just now. Recording is not affected.', code: error.code }, status);
    }
    console.error('live-key-points failed', error instanceof Error ? error.message : String(error));
    return json({ error: 'Notes are unavailable just now. Recording is not affected.' }, 500);
  }
});
