import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ArrowUpRight, PenLine } from 'lucide-react';
import { staticReviews } from '../../data/testimonials';
import { SITE } from '../../config/site';
import './Reviews.css';
import Scramble from '../Scramble/Scramble.jsx';

const Stars = ({ value, size = 16 }) => (
  <span className="rv-stars" role="img" aria-label={`${value} de 5 estrelas`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={size} className={n <= Math.round(value) ? 'on' : ''} aria-hidden="true" />
    ))}
  </span>
);

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

// Junta as três fontes num formato único
function normalize(data) {
  const site = (data?.site || []).map((r) => ({
    id: `site-${r.id}`,
    source: 'Site',
    name: r.nome,
    project: r.projeto,
    rating: r.nota,
    text: r.texto,
  }));
  const google = (data?.google?.reviews || []).map((r) => ({
    id: `g-${r.id}`,
    source: 'Google',
    name: r.author,
    nameUrl: r.authorUrl,
    photo: r.photo,
    project: r.relativeTime,
    rating: r.rating,
    text: r.text,
  }));
  const staticOnes = staticReviews.map((r) => ({ ...r, rating: r.rating ?? null }));
  return [...site, ...google, ...staticOnes].slice(0, 9);
}

const Reviews = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/avaliacoes', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setData(d))
      .catch(() => {});
    return () => ctrl.abort();
  }, []);

  const reviews = normalize(data);
  const google = data?.google;

  return (
    <section className="reviews-section" id="avaliacoes">
      <div className="reviews-container">
        <motion.div
          className="reviews-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow"><Scramble text="avaliações" /></span>
          <h2>O que dizem meus clientes</h2>

          <div className="reviews-summary">
            {google?.rating && (
              <a className="rv-chip" href={google.url || undefined} target="_blank" rel="noopener noreferrer">
                <strong>{google.rating.toFixed(1).replace('.', ',')}</strong>
                <Stars value={google.rating} size={14} />
                <span>{google.total} no Google</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {SITE.freelas99 && (
              <a className="rv-chip" href={SITE.freelas99} target="_blank" rel="noopener noreferrer">
                <span>Perfil no 99Freelas</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            <a className="rv-cta" href="/avaliar">
              <PenLine size={16} aria-hidden="true" /> Já trabalhou comigo? Avalie
            </a>
          </div>
        </motion.div>

        <div className="reviews-grid">
          {reviews.map((r, index) => (
            <motion.figure
              className="review-card"
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.15, duration: 0.6 }}
            >
              <div className="rv-top">
                <Quote size={26} className="rv-quote" aria-hidden="true" />
                <span className={`rv-source rv-source-${r.source.toLowerCase()}`}>via {r.source}</span>
              </div>
              {r.rating ? <Stars value={r.rating} /> : null}
              <blockquote className="review-text">“{r.text}”</blockquote>
              <figcaption className="client-info">
                {r.photo ? (
                  <img className="client-photo" src={r.photo} alt="" width="44" height="44" loading="lazy" referrerPolicy="no-referrer" />
                ) : (
                  <span className="client-avatar" aria-hidden="true">{initials(r.name)}</span>
                )}
                <span className="client-details">
                  {r.nameUrl ? (
                    <a className="client-name" href={r.nameUrl} target="_blank" rel="noopener noreferrer">{r.name}</a>
                  ) : (
                    <span className="client-name">{r.name}</span>
                  )}
                  {r.project && <span className="client-role">{r.project}</span>}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {google?.reviews?.length > 0 && (
          <p className="rv-attribution">Avaliações do Google exibidas a partir do Google Maps.</p>
        )}
      </div>
    </section>
  );
};

export default Reviews;
