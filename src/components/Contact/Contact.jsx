import React, { useRef, useState } from 'react';
import { Send, LoaderCircle, CircleCheck, MessageCircle, MapPin } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from '../icons/BrandIcons.jsx';
import { SITE, whatsappLink } from '../../config/site';
import { useI18n } from '../../i18n/index.jsx';
import '../Form/form.css';
import './Contact.css';

const empty = { nome: '', email: '', whatsapp: '', tipo: '', orcamento: '', mensagem: '', consentimento: false, website: '' };

// Devolve só os nomes dos campos com problema; a mensagem vem do dicionário do idioma
function validate(v) {
  const e = [];
  if (v.nome.trim().length < 2) e.push('nome');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.push('email');
  if (v.whatsapp && !/^[\d\s()+-]{8,30}$/.test(v.whatsapp)) e.push('whatsapp');
  if (!v.tipo) e.push('tipo');
  if (v.mensagem.trim().length < 10) e.push('mensagem');
  if (!v.consentimento) e.push('consentimento');
  return e;
}

const Contact = () => {
  const { t, lang } = useI18n();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState([]); // nomes dos campos com erro
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const [editing, setEditing] = useState('');

  const types = t('contact.types');
  const budgets = t('contact.budgets');
  const hasError = (name) => errors.includes(name);

  // Texto da barra da janela, como um terminal mostrando o que está acontecendo
  const barStatus =
    status === 'sending' ? t('contact.bar.sending')
      : status === 'success' ? t('contact.bar.success')
      : status === 'error' ? t('contact.bar.error')
      : editing ? t('contact.bar.editing', { field: editing })
      : t('contact.bar.idle');

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (hasError(field)) setErrors((er) => er.filter((f) => f !== field));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (found.length) {
      document.getElementById(`ct-${found[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const r = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // "idioma" avisa no e-mail em qual idioma responder
        body: JSON.stringify({ ...values, idioma: lang, t: startedAt.current }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        if (data.errors) setErrors(Object.keys(data.errors));
        const msg = t(`contact.server.${r.status}`);
        throw new Error(msg.startsWith('contact.') ? t('contact.server.generic') : msg);
      }
      setStatus('success');
      setValues(empty);
    } catch (err) {
      setServerMsg(err.message && !/fetch|network/i.test(err.message) ? err.message : t('contact.server.generic'));
      setStatus('error');
    }
  };

  const fieldProps = (name) => ({
    id: `ct-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    'aria-invalid': hasError(name) || undefined,
    'aria-describedby': hasError(name) ? `ct-${name}-err` : undefined,
  });

  const Err = ({ name }) =>
    hasError(name) ? <span className="field-error" id={`ct-${name}-err`}>{t(`contact.errors.${name}`)}</span> : null;

  const typeLabel = types.find((o) => o.value === values.tipo)?.label;
  const whatsFallback = whatsappLink(
    `${t('contact.whatsFallback')} ${typeLabel ? `${t('contact.whatsProject', { type: typeLabel })} ` : ''}${values.mensagem}`.trim(),
  );
  const optional = <span className="opt">{t('contact.optional')}</span>;

  return (
    <section className="contact-section" id="contato">
      <div className="contact-container">
        <div className="contact-intro">
          <h2>{t('contact.title')}</h2>
          <p>{t('contact.lead')}</p>

          <ul className="contact-channels">
            <li>
              <a href={whatsappLink(t('site.whatsappMsg'))} target="_blank" rel="noopener noreferrer">
                <span className="ch-icon"><MessageCircle size={18} aria-hidden="true" /></span>
                <span>
                  <small>{t('contact.channels.whatsapp')}</small>
                  {lang === 'pt' ? SITE.whatsappDisplay : SITE.whatsappDisplayIntl}
                </span>
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                <span className="ch-icon"><InstagramIcon size={18} /></span>
                <span><small>{t('contact.channels.instagram')}</small>@anabelly_passos</span>
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="ch-icon"><LinkedinIcon size={18} /></span>
                <span><small>{t('contact.channels.linkedin')}</small>Anabelly Passos</span>
              </a>
            </li>
            <li className="ch-static">
              <span className="ch-icon"><MapPin size={18} aria-hidden="true" /></span>
              <span><small>{t('contact.channels.service')}</small>{t('contact.channels.serviceText')}</span>
            </li>
          </ul>
        </div>

        <div className="form-window">
          <div className="form-window-bar" aria-hidden="true">
            <span className="dots"><i /><i /><i /></span>
            {t('contact.windowName')}
            <span className={`bar-status bar-${status}`}>
              {barStatus}
              {status === 'idle' && <span className="bar-caret" />}
            </span>
          </div>

          {status === 'success' ? (
            <div className="form-success" role="status">
              <span className="ok-icon"><CircleCheck size={30} aria-hidden="true" /></span>
              <h3>{t('contact.success.title')}</h3>
              <p>{t('contact.success.text')}</p>
              <button type="button" className="btn-link" onClick={() => setStatus('idle')}>
                {t('contact.success.again')}
              </button>
            </div>
          ) : (
            <form
              className="form-body"
              onSubmit={onSubmit}
              noValidate
              onFocus={(e) => setEditing(t('contact.barFields')[e.target.name] || '')}
              onBlur={() => setEditing('')}
            >
              <div className="form-row">
                <div className={`field ${hasError('nome') ? 'has-error' : ''}`}>
                  <label htmlFor="ct-nome">{t('contact.fields.nome')}</label>
                  <input type="text" autoComplete="name" maxLength={80} {...fieldProps('nome')} />
                  <Err name="nome" />
                </div>
                <div className={`field ${hasError('email') ? 'has-error' : ''}`}>
                  <label htmlFor="ct-email">{t('contact.fields.email')}</label>
                  <input type="email" autoComplete="email" maxLength={160} {...fieldProps('email')} />
                  <Err name="email" />
                </div>
              </div>

              <div className="form-row">
                <div className={`field ${hasError('whatsapp') ? 'has-error' : ''}`}>
                  <label htmlFor="ct-whatsapp">{t('contact.fields.whatsapp')} {optional}</label>
                  <input type="tel" autoComplete="tel" inputMode="tel" maxLength={30} placeholder={t('contact.phonePlaceholder')} {...fieldProps('whatsapp')} />
                  <Err name="whatsapp" />
                </div>
                <div className={`field ${hasError('tipo') ? 'has-error' : ''}`}>
                  <label htmlFor="ct-tipo">{t('contact.fields.tipo')}</label>
                  <select {...fieldProps('tipo')}>
                    <option value="" disabled>{t('contact.select')}</option>
                    {types.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <Err name="tipo" />
                </div>
              </div>

              <div className={`field ${hasError('orcamento') ? 'has-error' : ''}`}>
                <label htmlFor="ct-orcamento">{t('contact.fields.orcamento')} {optional}</label>
                <select {...fieldProps('orcamento')}>
                  <option value="">{t('contact.budgetNone')}</option>
                  {budgets.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <Err name="orcamento" />
              </div>

              <div className={`field ${hasError('mensagem') ? 'has-error' : ''}`}>
                <label htmlFor="ct-mensagem">{t('contact.fields.mensagem')}</label>
                <textarea
                  rows={5}
                  maxLength={2000}
                  placeholder={t('contact.messagePlaceholder')}
                  {...fieldProps('mensagem')}
                />
                <Err name="mensagem" />
              </div>

              {/* Campo invisível: pessoas não veem, robôs preenchem */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="ct-website">{t('contact.honeypot')}</label>
                <input id="ct-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
              </div>

              <div className={`field ${hasError('consentimento') ? 'has-error' : ''}`}>
                <label className="check" htmlFor="ct-consentimento">
                  <input
                    type="checkbox"
                    id="ct-consentimento"
                    checked={values.consentimento}
                    onChange={set('consentimento')}
                    aria-invalid={hasError('consentimento') || undefined}
                  />
                  <span>
                    {t('contact.consentBefore')}{' '}
                    <a href="/privacidade" target="_blank" rel="noopener" hrefLang="pt-BR">{t('contact.consentLink')}</a>{' '}
                    {t('contact.consentAfter')}
                  </span>
                </label>
                <Err name="consentimento" />
              </div>

              {status === 'error' && (
                <div className="form-alert error" role="alert">
                  {serverMsg}{' '}
                  <a href={whatsFallback} target="_blank" rel="noopener noreferrer">{t('contact.sendWhats')}</a>
                </div>
              )}

              <button type="submit" className="btn-submit" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><LoaderCircle size={18} className="spin" aria-hidden="true" /> {t('contact.sending')}</>
                ) : (
                  <>{t('contact.submit')} <Send size={17} aria-hidden="true" /></>
                )}
              </button>
              <p className="form-note">{t('contact.note')}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
