// POST /api/waitlist  { email, company (honeypot), source }
// Guarda el correo en el KV "WAITLIST" (binding configurado en Cloudflare Pages).
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function onRequestPost({ request, env }) {
  if (!env.WAITLIST) return json({ ok: false, error: 'storage_not_configured' }, 503);
  let data;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'bad_request' }, 400); }
  if (data && data.company) return json({ ok: true }); // honeypot: bots llenan este campo
  const email = String((data && data.email) || '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: 'invalid_email' }, 400);
  const key = 'email:' + email;
  if (!(await env.WAITLIST.get(key))) {
    await env.WAITLIST.put(key, JSON.stringify({
      email, createdAt: new Date().toISOString(), drop: '001', source: String(data.source || 'site').slice(0, 40)
    }));
  }
  return json({ ok: true });
}
