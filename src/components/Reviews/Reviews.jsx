import React, { useEffect, useState } from 'react';
import { Quote, Star, ArrowUpRight, PenLine } from 'lucide-react';
import { staticReviews } from '../../data/testimonials';
import { SITE } from '../../config/site';
import { useI18n } from '../../i18n/index.jsx';
import './Reviews.css';

const Stars = ({ value, size = 16, label }) => (
  <span className="rv-stars" role="img" aria-label={label}>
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
  const { t, locale } = useI18n();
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
        <div className="reviews-header">
          <div className="section-head">
            <h2>{t('reviews.title')}</h2>
            <p>{t('reviews.lead')}</p>
          </div>

          <div className="reviews-summary">
            {google?.rating && (
              <a className="rv-chip" href={google.url || undefined} target="_blank" rel="noopener noreferrer">
                <strong>{google.rating.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong>
                <Stars value={google.rating} size={14} label={t('reviews.stars', { n: google.rating })} />
                <span>{t('reviews.onGoogle', { n: google.total })}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {SITE.freelas99 && (
              <a className="rv-chip" href={SITE.freelas99} target="_blank" rel="noopener noreferrer">
                <span>{t('reviews.profile99')}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            <a className="rv-cta" href="/avaliar">
              <PenLine size={16} aria-hidden="true" /> {t('reviews.cta')}
            </a>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((r) => (
            <figure className="review-card" key={r.id}>
              <div className="rv-top">
                {r.rating ? <Stars value={r.rating} label={t('reviews.stars', { n: r.rating })} /> : <Quote size={20} className="rv-quote" aria-hidden="true" />}
                <span className={`rv-source rv-source-${r.source.toLowerCase()}`}>{t('reviews.via', { source: r.source })}</span>
              </div>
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
            </figure>
          ))}
        </div>

        {google?.reviews?.length > 0 && (
          <p className="rv-attribution">{t('reviews.attribution')}</p>
        )}
      </div>
    </section>
  );
};

export default Reviews;
