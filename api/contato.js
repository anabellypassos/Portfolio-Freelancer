// POST /api/contato — recebe o formulário de orçamento e envia para o seu e-mail
import {
  json, readBody, sameOrigin, ipHash, clean, isEmail, looksLikeBot,
  rateLimit, hasEmail, sendEmail, emailLayout, esc,
} from './_lib/util.js';

const TIPOS = ['Site institucional', 'Landing page', 'Loja virtual', 'Sistema web', 'Aplicativo', 'UI/UX design', 'Outro'];
// Idioma em que a pessoa usou o site (para você saber em qual idioma responder)
const IDIOMAS = { pt: 'Português', en: 'Inglês', es: 'Espanhol' };
const ORCAMENTOS = ['Ainda não sei', 'Até R$ 1.500', 'R$ 1.500 a R$ 3.000', 'R$ 3.000 a R$ 6.000', 'Acima de R$ 6.000'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { error: 'Método não permitido.' });
  }
  if (!sameOrigin(req)) return json(res, 403, { error: 'Origem não permitida.' });

  const body = readBody(req);
  // Robô? Fingimos sucesso para ele não tentar de novo.
  if (looksLikeBot(body)) return json(res, 200, { ok: true });

  const nome = clean(body.nome, 80);
  const email = clean(body.email, 160);
  const whatsapp = clean(body.whatsapp ?? '', 30);
  const tipo = clean(body.tipo, 40);
  const orcamento = clean(body.orcamento ?? '', 40);
  const mensagem = clean(body.mensagem, 2000);
  const idioma = IDIOMAS[body.idioma] || IDIOMAS.pt;

  const errors = {};
  if (!nome || nome.length < 2) errors.nome = 'Informe seu nome.';
  if (!email || !isEmail(email)) errors.email = 'Informe um e-mail válido.';
  if (whatsapp === null || (whatsapp && !/^[\d\s()+-]{8,30}$/.test(whatsapp))) errors.whatsapp = 'WhatsApp inválido.';
  if (!TIPOS.includes(tipo)) errors.tipo = 'Escolha o tipo de projeto.';
  if (orcamento && !ORCAMENTOS.includes(orcamento)) errors.orcamento = 'Faixa de orçamento inválida.';
  if (!mensagem || mensagem.length < 10) errors.mensagem = 'Conte um pouco mais sobre o projeto (mín. 10 caracteres).';
  if (body.consentimento !== true) errors.consentimento = 'É preciso aceitar a Política de Privacidade.';
  if (Object.keys(errors).length) return json(res, 400, { error: 'Confira os campos destacados.', errors });

  if (!(await rateLimit(`rl:contato:${ipHash(req)}`, 5, 3600))) {
    return json(res, 429, { error: 'Muitas mensagens em pouco tempo. Tente mais tarde ou chame no WhatsApp.' });
  }

  if (!hasEmail()) {
    console.error('Formulário sem RESEND_API_KEY / CONTACT_TO_EMAIL configurados.');
    return json(res, 503, { error: 'O formulário está em manutenção. Fale comigo pelo WhatsApp.' });
  }

  const row = (label, value) =>
    value ? `<p style="margin:0 0 10px"><strong>${label}:</strong> ${esc(value)}</p>` : '';

  try {
    await sendEmail({
      subject: `${idioma !== IDIOMAS.pt ? `[${idioma}] ` : ''}Novo orçamento: ${tipo} — ${nome}`,
      replyTo: email,
      html: emailLayout(
        'Novo pedido de orçamento pelo site',
        row('Nome', nome) +
          row('E-mail', email) +
          row('WhatsApp', whatsapp) +
          row('Tipo de projeto', tipo) +
          row('Orçamento', orcamento) +
          row('Idioma do site', idioma) +
          `<p style="margin:16px 0 6px"><strong>Mensagem:</strong></p>
           <div style="white-space:pre-wrap;background:#FFFAF9;border:1px solid #F1DADA;border-radius:8px;padding:12px">${esc(mensagem)}</div>
           <p style="margin-top:18px;font-size:13px;color:#6B5D5E">Responda este e-mail para falar direto com ${esc(nome)}.</p>`,
      ),
    });
    return json(res, 200, { ok: true });
  } catch (e) {
    console.error(e);
    return json(res, 502, { error: 'Não consegui enviar agora. Tente de novo ou fale pelo WhatsApp.' });
  }
}
