// Utilitários compartilhados pelas funções da pasta /api (Vercel Serverless Functions).
// Arquivos que começam com "_" não viram rotas públicas.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

/* ---------- Respostas ---------- */
export function json(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export function html(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.end(body);
}

export function readBody(req) {
  const b = req.body;
  if (b && typeof b === 'object') return b;
  if (typeof b === 'string') {
    try {
      return JSON.parse(b);
    } catch {
      return {};
    }
  }
  return {};
}

/* ---------- Segurança ---------- */

// Só aceita envios feitos a partir do próprio site
export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function clientIp(req) {
  const fwd = String(req.headers['x-forwarded-for'] || '');
  return fwd.split(',')[0].trim() || req.headers['x-real-ip'] || 'unknown';
}

// O IP nunca é guardado em texto puro (LGPD): vira um código irreversível
export function ipHash(req) {
  return createHash('sha256')
    .update(clientIp(req) + (process.env.REVIEW_SECRET || 'anabelly'))
    .digest('hex')
    .slice(0, 24);
}

export function sign(value) {
  const secret = process.env.REVIEW_SECRET;
  if (!secret) return null;
  return createHmac('sha256', secret).update(String(value)).digest('hex');
}

export function verify(value, signature) {
  const expected = sign(value);
  if (!expected || typeof signature !== 'string' || signature.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Limpa texto: remove caracteres de controle e espaços extras
export function clean(value, max) {
  if (typeof value !== 'string') return '';
  const v = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return v.length > max ? null : v;
}

export const isEmail = (v) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(v);

// Robôs costumam enviar o formulário em menos de 3 segundos
export function looksLikeBot(body) {
  if (body.website) return true; // campo invisível (honeypot)
  const t = Number(body.t);
  return Number.isFinite(t) && t > 0 && Date.now() - t < 3000;
}

export function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '');
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `https://${host}`;
}

/* ---------- Banco Redis (Upstash, via Vercel Marketplace) ---------- */
const redisUrl = () => process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const redisToken = () => process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

export const hasRedis = () => Boolean(redisUrl() && redisToken());

export async function redis(...command) {
  const r = await fetch(redisUrl(), {
    method: 'POST',
    headers: { Authorization: `Bearer ${redisToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  const data = await r.json();
  if (!r.ok || data.error) throw new Error(`Redis: ${data.error || r.status}`);
  return data.result;
}

// Limite de envios por pessoa. Se o banco estiver fora do ar, não bloqueia ninguém.
export async function rateLimit(key, limit, windowSeconds) {
  if (!hasRedis()) return true;
  try {
    const count = await redis('INCR', key);
    if (count === 1) await redis('EXPIRE', key, windowSeconds);
    return count <= limit;
  } catch (e) {
    console.error(e);
    return true;
  }
}

/* ---------- E-mail (Resend) ---------- */
export const hasEmail = () => Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

export async function sendEmail({ subject, html: body, replyTo }) {
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Site Anabelly Passos <onboarding@resend.dev>',
      to: process.env.CONTACT_TO_EMAIL.split(',').map((s) => s.trim()),
      subject,
      html: body,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}

// Moldura simples para os e-mails
export const emailLayout = (title, inner) => `
<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#2E2526">
  <div style="background:#D48E8E;color:#fff;padding:18px 24px;border-radius:12px 12px 0 0">
    <strong style="font-size:16px">${title}</strong>
  </div>
  <div style="border:1px solid #F1DADA;border-top:0;padding:24px;border-radius:0 0 12px 12px;line-height:1.6">
    ${inner}
  </div>
  <p style="font-size:12px;color:#9B8A8A;text-align:center">Enviado automaticamente por anabellypassos.com.br</p>
</div>`;
