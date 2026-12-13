// GET /api/waitlist-export?token=TU_TOKEN  -> descarga CSV con los registros.
// Requiere la variable secreta ADMIN_TOKEN en Cloudflare Pages (usa una larga y aleatoria).
const csvCell = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';

export async function onRequestGet({ request, env }) {
  if (!env.WAITLIST || !env.ADMIN_TOKEN) return new Response('No configurado', { status: 503 });
  const token = new URL(request.url).searchParams.get('token') || '';
  if (token !== env.ADMIN_TOKEN) return new Response('No autorizado', { status: 401 });
  const rows = [['email', 'fecha', 'drop', 'origen']];
  let cursor;
  do {
    const page = await env.WAITLIST.list({ prefix: 'email:', cursor });
    for (const k of page.keys) {
      const raw = await env.WAITLIST.get(k.name);
      if (!raw) continue;
      try { const r = JSON.parse(raw); rows.push([r.email, r.createdAt, r.drop, r.source]); } catch {}
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return new Response(rows.map(r => r.map(csvCell).join(',')).join('\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="loyil-lista-de-espera.csv"', 'Cache-Control': 'no-store' }
  });
}
