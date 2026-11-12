// POST /api/avaliacao — o cliente envia uma avaliação pela página /avaliar.
// Ela fica "pendente" e você recebe um e-mail com o botão para aprovar.
import { randomUUID } from 'node:crypto';
import {
  json, readBody, sameOrigin, ipHash, clean, looksLikeBot, rateLimit,
  hasRedis, redis, hasEmail, sendEmail, emailLayout, esc, sign, siteUrl,
} from './_lib/util.js';

const PENDING_TTL = 60 * 60 * 24 * 60; // pendentes somem sozinhas em 60 dias

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { error: 'Método não permitido.' });
  }
  if (!sameOrigin(req)) return json(res, 403, { error: 'Origem não permitida.' });

  const body = readBody(req);
  if (looksLikeBot(body)) return json(res, 200, { ok: true });

  const nome = clean(body.nome, 60);
  const projeto = clean(body.projeto ?? '', 100);
  const texto = clean(body.texto, 800);
  const nota = Number(body.nota);

  const errors = {};
  if (!nome || nome.length < 2) errors.nome = 'Informe seu nome.';
  if (projeto === null) errors.projeto = 'Nome do projeto muito longo.';
  if (!Number.isInteger(nota) || nota < 1 || nota > 5) errors.nota = 'Escolha de 1 a 5 estrelas.';
  if (!texto || texto.length < 10) errors.texto = 'Escreva pelo menos 10 caracteres.';
  if (body.autorizo !== true) errors.autorizo = 'É preciso autorizar a publicação.';
  if (Object.keys(errors).length) return json(res, 400, { error: 'Confira os campos destacados.', errors });

  if (!(await rateLimit(`rl:avaliacao:${ipHash(req)}`, 3, 3600))) {
    return json(res, 429, { error: 'Muitas avaliações em pouco tempo. Tente mais tarde.' });
  }

  const review = { id: randomUUID(), nome, projeto, nota, texto, criadaEm: new Date().toISOString(), status: 'pendente' };
  const canModerate = hasRedis() && Boolean(process.env.REVIEW_SECRET);

  try {
    if (canModerate) {
      await redis('SET', `review:${review.id}`, JSON.stringify(review), 'EX', PENDING_TTL);
    }

    if (hasEmail()) {
      const stars = '★'.repeat(nota) + '☆'.repeat(5 - nota);
      const link = canModerate
        ? `${siteUrl(req)}/api/moderar?id=${review.id}&sig=${sign(review.id)}`
        : null;
      await sendEmail({
        subject: `Nova avaliação ${stars} de ${nome}`,
        html: emailLayout(
          'Você recebeu uma nova avaliação',
          `<p style="font-size:22px;color:#D48E8E;margin:0 0 8px">${stars}</p>
           <p style="margin:0 0 4px"><strong>${esc(nome)}</strong>${projeto ? ` · ${esc(projeto)}` : ''}</p>
           <div style="white-space:pre-wrap;background:#FFFAF9;border:1px solid #F1DADA;border-radius:8px;padding:12px;margin:12px 0">${esc(texto)}</div>
           ${
             link
               ? `<p><a href="${link}" style="display:inline-block;background:#B87373;color:#fff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:bold">Revisar e aprovar</a></p>
                  <p style="font-size:12px;color:#9B8A8A">Ela só aparece no site depois que você aprovar.</p>`
               : `<p style="font-size:13px;color:#6B5D5E">O modo automático ainda não está configurado: para publicar, adicione esta avaliação manualmente.</p>`
           }`,
        ),
      });
    } else if (!canModerate) {
      return json(res, 503, { error: 'As avaliações estão em manutenção. Tente novamente mais tarde.' });
    }

    return json(res, 200, { ok: true });
  } catch (e) {
    console.error(e);
    return json(res, 502, { error: 'Não consegui enviar agora. Tente novamente em instantes.' });
  }
}
