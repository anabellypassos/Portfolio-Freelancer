// /api/moderar — página que abre pelo botão do e-mail para aprovar, recusar ou remover avaliações.
// O link é assinado (REVIEW_SECRET): só quem recebeu o e-mail consegue usar.
// A aprovação exige clicar num botão (POST), assim o "pré-visualizador" do e-mail não aprova sozinho.
import { html, readBody, verify, hasRedis, redis, esc } from './_lib/util.js';

const page = (title, inner) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<style>
  body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:#FFFAF9;color:#2E2526;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:20px}
  .card{background:#fff;border:1px solid #F1DADA;border-radius:16px;max-width:520px;width:100%;padding:28px;box-shadow:0 20px 50px rgba(184,115,115,.12)}
  h1{font-size:20px;margin:0 0 16px}
  .stars{color:#D48E8E;font-size:22px;letter-spacing:2px}
  .txt{white-space:pre-wrap;background:#FFFAF9;border:1px solid #F1DADA;border-radius:10px;padding:14px;margin:14px 0;line-height:1.6}
  .meta{color:#6B5D5E;font-size:14px}
  .actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
  button{border:0;border-radius:999px;padding:12px 22px;font-weight:600;font-size:15px;cursor:pointer}
  .ok{background:#B87373;color:#fff}.no{background:#F4E6E6;color:#6B5D5E}
  .tag{display:inline-block;font-size:12px;padding:3px 10px;border-radius:999px;background:#F4E6E6;color:#6B5D5E}
  a{color:#B87373}
</style></head><body><div class="card">${inner}</div></body></html>`;

const form = (id, sig, action, label, cls) => `
  <form method="post" action="/api/moderar">
    <input type="hidden" name="id" value="${esc(id)}"><input type="hidden" name="sig" value="${esc(sig)}">
    <input type="hidden" name="action" value="${action}">
    <button class="${cls}" type="submit">${label}</button>
  </form>`;

export default async function handler(req, res) {
  if (!hasRedis()) return html(res, 503, page('Indisponível', '<h1>Banco de avaliações não configurado.</h1>'));

  const params = req.method === 'POST' ? readBody(req) : req.query || {};
  const id = String(params.id || '');
  const sig = String(params.sig || '');

  if (!/^[0-9a-f-]{36}$/.test(id) || !verify(id, sig)) {
    return html(res, 403, page('Link inválido', '<h1>Link inválido ou expirado.</h1>'));
  }

  const raw = await redis('GET', `review:${id}`);
  if (!raw) return html(res, 404, page('Não encontrada', '<h1>Essa avaliação não existe mais.</h1><p class="meta">Ela pode ter sido recusada ou expirado (60 dias).</p>'));
  const review = JSON.parse(raw);

  if (req.method === 'POST') {
    const action = String(params.action || '');
    if (action === 'aprovar') {
      review.status = 'aprovada';
      review.aprovadaEm = new Date().toISOString();
      await redis('SET', `review:${id}`, JSON.stringify(review)); // sem prazo de validade
      await redis('ZADD', 'reviews:approved', Date.parse(review.criadaEm) || Date.now(), id);
      return html(res, 200, page('Aprovada', '<h1>✅ Avaliação aprovada!</h1><p class="meta">Ela aparece no site em até 5 minutos.</p><p><a href="/#avaliacoes">Ver no site</a></p>'));
    }
    if (action === 'recusar' || action === 'remover') {
      await redis('ZREM', 'reviews:approved', id);
      await redis('DEL', `review:${id}`);
      return html(res, 200, page('Removida', `<h1>Avaliação ${action === 'recusar' ? 'recusada' : 'removida do site'}.</h1>`));
    }
    return html(res, 400, page('Ação inválida', '<h1>Ação inválida.</h1>'));
  }

  const stars = '★'.repeat(review.nota) + '☆'.repeat(5 - review.nota);
  const approved = review.status === 'aprovada';
  return html(
    res,
    200,
    page(
      'Moderar avaliação',
      `<h1>Avaliação de ${esc(review.nome)} <span class="tag">${approved ? 'publicada' : 'pendente'}</span></h1>
       <div class="stars">${stars}</div>
       ${review.projeto ? `<p class="meta">Projeto: ${esc(review.projeto)}</p>` : ''}
       <div class="txt">${esc(review.texto)}</div>
       <p class="meta">Enviada em ${new Date(review.criadaEm).toLocaleString('pt-BR', { timeZone: 'America/Bahia' })}</p>
       <div class="actions">
         ${approved ? form(id, sig, 'remover', 'Remover do site', 'no') : form(id, sig, 'aprovar', 'Aprovar e publicar', 'ok') + form(id, sig, 'recusar', 'Recusar', 'no')}
       </div>`,
    ),
  );
}
