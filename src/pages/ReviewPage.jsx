import React, { useEffect, useRef, useState } from 'react';
import { Star, Send, LoaderCircle, CircleCheck, ArrowUpRight } from 'lucide-react';
import PageShell from './PageShell.jsx';
import '../components/Form/form.css';
import Scramble from '../components/Scramble/Scramble.jsx';

const LABELS = ['', 'Ruim', 'Regular', 'Bom', 'Muito bom', 'Excelente'];

// Link para enviar ao cliente: /avaliar?cliente=Maria&projeto=Site%20da%20Clinica
const params = new URLSearchParams(window.location.search);

const ReviewPage = () => {
  const [values, setValues] = useState({
    nome: params.get('cliente')?.slice(0, 60) || '',
    projeto: params.get('projeto')?.slice(0, 100) || '',
    nota: 0,
    texto: '',
    autorizo: false,
    website: '',
  });
  const [hover, setHover] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverMsg, setServerMsg] = useState('');
  const [googleUrl, setGoogleUrl] = useState(null);
  const startedAt = useRef(Date.now());

  // Busca o link "avaliar no Google" (vem da configuração do servidor)
  useEffect(() => {
    fetch('/api/avaliacoes')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.google?.writeReviewUrl && setGoogleUrl(d.google.writeReviewUrl))
      .catch(() => {});
  }, []);

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = {};
    if (values.nome.trim().length < 2) found.nome = 'Informe seu nome.';
    if (!values.nota) found.nota = 'Escolha de 1 a 5 estrelas.';
    if (values.texto.trim().length < 10) found.texto = 'Escreva pelo menos 10 caracteres.';
    if (!values.autorizo) found.autorizo = 'Marque para autorizar a publicação.';
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus('sending');
    try {
      const r = await fetch('/api/avaliacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, nota: Number(values.nota), t: startedAt.current }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || 'Erro ao enviar.');
      }
      setStatus('success');
    } catch (err) {
      setServerMsg(err.message);
      setStatus('error');
    }
  };

  const shown = hover || Number(values.nota);

  return (
    <PageShell title="Avalie meu trabalho · Anabelly Passos" noindex>
      <div className="review-page">
        <div className="review-page-intro">
          <span className="eyebrow"><Scramble text="avaliação" /></span>
          <h1>Como foi trabalhar comigo?</h1>
          <p>
            Sua opinião ajuda outras pessoas a decidirem com mais segurança e me ajuda a evoluir.
            Leva menos de 1 minuto.
          </p>
          <p>Depois de enviada, a avaliação passa por uma revisão rápida e aparece no meu site.</p>
        </div>

        <div className="form-window">
          <div className="form-window-bar" aria-hidden="true">
            <span className="dots"><i /><i /><i /></span>
            avaliacao.form
          </div>

          {status === 'success' ? (
            <div className="form-success" role="status">
              <span className="ok-icon"><CircleCheck size={30} aria-hidden="true" /></span>
              <h3>Muito obrigada!</h3>
              <p>Sua avaliação foi enviada. Fico muito feliz com o seu retorno.</p>
              {googleUrl && (
                <>
                  <p>Se puder, deixe também uma avaliação no Google. Isso me ajuda muito a ser encontrada:</p>
                  <a className="btn-google" href={googleUrl} target="_blank" rel="noopener noreferrer">
                    Avaliar no Google <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </>
              )}
            </div>
          ) : (
            <form className="form-body" onSubmit={onSubmit} noValidate>
              <fieldset className={`field ${errors.nota ? 'has-error' : ''}`} style={{ border: 0, margin: 0, padding: 0 }}>
                <legend>Sua nota</legend>
                <div className="star-picker" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <React.Fragment key={n}>
                      <input
                        type="radio"
                        id={`nota-${n}`}
                        name="nota"
                        value={n}
                        checked={Number(values.nota) === n}
                        onChange={set('nota')}
                      />
                      <label
                        htmlFor={`nota-${n}`}
                        className={n <= shown ? 'on' : ''}
                        onMouseEnter={() => setHover(n)}
                        aria-label={`${n} estrela${n > 1 ? 's' : ''} — ${LABELS[n]}`}
                      >
                        <Star size={34} aria-hidden="true" />
                      </label>
                    </React.Fragment>
                  ))}
                </div>
                <span className="star-caption" aria-live="polite">{LABELS[shown]}</span>
                {errors.nota && <span className="field-error">{errors.nota}</span>}
              </fieldset>

              <div className="form-row">
                <div className={`field ${errors.nome ? 'has-error' : ''}`}>
                  <label htmlFor="rv-nome">Seu nome <span className="opt">(como deve aparecer)</span></label>
                  <input id="rv-nome" type="text" maxLength={60} autoComplete="name" placeholder="Ex.: Maria S." value={values.nome} onChange={set('nome')} />
                  {errors.nome && <span className="field-error">{errors.nome}</span>}
                </div>
                <div className="field">
                  <label htmlFor="rv-projeto">Projeto <span className="opt">(opcional)</span></label>
                  <input id="rv-projeto" type="text" maxLength={100} placeholder="Ex.: Site da clínica" value={values.projeto} onChange={set('projeto')} />
                </div>
              </div>

              <div className={`field ${errors.texto ? 'has-error' : ''}`}>
                <label htmlFor="rv-texto">Seu comentário</label>
                <textarea
                  id="rv-texto"
                  rows={5}
                  maxLength={800}
                  placeholder="Como foi a experiência? O resultado atendeu ao que você precisava?"
                  value={values.texto}
                  onChange={set('texto')}
                />
                {errors.texto && <span className="field-error">{errors.texto}</span>}
              </div>

              <div className="hp-field" aria-hidden="true">
                <label htmlFor="rv-website">Não preencha</label>
                <input id="rv-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
              </div>

              <div className={`field ${errors.autorizo ? 'has-error' : ''}`}>
                <label className="check" htmlFor="rv-autorizo">
                  <input id="rv-autorizo" type="checkbox" checked={values.autorizo} onChange={set('autorizo')} />
                  <span>
                    Autorizo a publicação do meu nome e desta avaliação no site anabellypassos.com.br.
                    Posso pedir a remoção quando quiser (<a href="/privacidade" target="_blank" rel="noopener">privacidade</a>).
                  </span>
                </label>
                {errors.autorizo && <span className="field-error">{errors.autorizo}</span>}
              </div>

              {status === 'error' && <div className="form-alert error" role="alert">{serverMsg}</div>}

              <button type="submit" className="btn-submit" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><LoaderCircle size={18} className="spin" aria-hidden="true" /> Enviando…</>
                ) : (
                  <>Enviar avaliação <Send size={17} aria-hidden="true" /></>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  );
};

export default ReviewPage;
