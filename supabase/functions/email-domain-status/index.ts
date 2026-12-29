// Reports whether the reminder sending domain is verified with the email provider, and which DNS records are still missing.
// Only the private scheduler may call this. Returns no secrets.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const token = req.headers.get('x-reminder-scheduler') ?? '';
  const { data: allowed } = token ? await supabase.rpc('verify_reminder_scheduler', { p_token: token }) : { data: false };
  if (allowed !== true) return json({ error: 'Unauthorised' }, 401);

  const key = Deno.env.get('RESEND_API_KEY');
  if (!key) return json({ error: 'No email key set' }, 500);
  const headers = { Authorization: `Bearer ${key}` };
  const list = await fetch('https://api.resend.com/domains', { headers });
  if (!list.ok) return json({ step: 'list', status: list.status, detail: (await list.text()).slice(0, 300) }, 200);
  const domains = ((await list.json()).data ?? []) as { id: string; name: string; status: string }[];
  const out = [];
  for (const d of domains) {
    const one = await fetch(`https://api.resend.com/domains/${d.id}`, { headers });
    const body = one.ok ? await one.json() : null;
    out.push({ name: d.name, status: d.status, region: body?.region, records: (body?.records ?? []).map((r: Record<string, unknown>) => ({ record: r.record, type: r.type, name: r.name, value: r.value, priority: r.priority, status: r.status })) });
  }
  return json({ from: Deno.env.get('REMINDER_FROM_EMAIL') ?? 'MyRhythm <noreply@myrhythmapp.com>', domains: out });
});
