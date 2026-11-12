// GET /api/avaliacoes — junta as avaliações do Google (Perfil da Empresa) com as aprovadas no site.
// Resultado fica em cache: o Google é consultado no máximo a cada 12h (economiza a cota da API).
import { json, hasRedis, redis } from './_lib/util.js';

const GOOGLE_CACHE_KEY = 'cache:google-reviews';
const GOOGLE_CACHE_TTL = 60 * 60 * 12;

async function fetchGoogle() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  if (hasRedis()) {
    try {
      const cached = await redis('GET', GOOGLE_CACHE_KEY);
      if (cached) return JSON.parse(cached);
    } catch (e) {
      console.error(e);
    }
  }

  const r = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=pt-BR`,
    {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri',
      },
    },
  );
  if (!r.ok) throw new Error(`Google Places ${r.status}: ${await r.text()}`);
  const place = await r.json();

  const data = {
    rating: place.rating ?? null,
    total: place.userRatingCount ?? 0,
    url: place.googleMapsUri ?? null,
    writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
    reviews: (place.reviews || [])
      .map((rv) => ({
        id: rv.name,
        author: rv.authorAttribution?.displayName || 'Cliente Google',
        authorUrl: rv.authorAttribution?.uri || null,
        photo: rv.authorAttribution?.photoUri || null,
        rating: rv.rating,
        text: rv.originalText?.text || rv.text?.text || '',
        relativeTime: rv.relativePublishTimeDescription || '',
        time: rv.publishTime || null,
      }))
      .filter((rv) => rv.text),
  };

  if (hasRedis()) {
    redis('SET', GOOGLE_CACHE_KEY, JSON.stringify(data), 'EX', GOOGLE_CACHE_TTL).catch(console.error);
  }
  return data;
}

async function fetchSite() {
  if (!hasRedis()) return [];
  const ids = await redis('ZRANGE', 'reviews:approved', '0', '29', 'REV');
  if (!ids || !ids.length) return [];
  const raws = await redis('MGET', ...ids.map((id) => `review:${id}`));
  return raws
    .filter(Boolean)
    .map((raw) => JSON.parse(raw))
    .filter((r) => r.status === 'aprovada')
    .map(({ id, nome, projeto, nota, texto, criadaEm }) => ({ id, nome, projeto, nota, texto, criadaEm }));
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return json(res, 405, { error: 'Método não permitido.' });
  }

  const [google, site] = await Promise.all([
    fetchGoogle().catch((e) => (console.error(e), null)),
    fetchSite().catch((e) => (console.error(e), [])),
  ]);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  // A Vercel guarda a resposta por 5 min: aprovações aparecem rápido e o site continua leve
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=3600');
  res.end(JSON.stringify({ google, site }));
}
