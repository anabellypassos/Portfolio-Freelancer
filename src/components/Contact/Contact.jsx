import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, LoaderCircle, CircleCheck, MessageCircle, MapPin } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from '../icons/BrandIcons.jsx';
import { SITE, whatsappLink } from '../../config/site';
import '../Form/form.css';
import './Contact.css';
import Scramble from '../Scramble/Scramble.jsx';

const TIPOS = ['Site institucional', 'Landing page', 'Loja virtual', 'Sistema web', 'UI/UX design', 'Outro'];
const ORCAMENTOS = ['Ainda não sei', 'Até R$ 1.500', 'R$ 1.500 a R$ 3.000', 'R$ 3.000 a R$ 6.000', 'Acima de R$ 6.000'];

const empty = { nome: '', email: '', whatsapp: '', tipo: '', orcamento: '', mensagem: '', consentimento: false, website: '' };

function validate(v) {
  const e = {};
  if (v.nome.trim().length < 2) e.nome = 'Informe seu nome.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Informe um e-mail válido.';
  if (v.whatsapp && !/^[\d\s()+-]{8,30}$/.test(v.whatsapp)) e.whatsapp = 'Use só números, ex.: (71) 99999-9999.';
  if (!v.tipo) e.tipo = 'Escolha o tipo de projeto.';
  if (v.mensagem.trim().length < 10) e.mensagem = 'Conte um pouco mais (mín. 10 caracteres).';
  if (!v.consentimento) e.consentimento = 'É preciso aceitar para eu poder te responder.';
  return e;
}

const Contact = () => {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverMsg, setServerMsg] = useState('');
  const startedAt = useRef(Date.now());
  const [editing, setEditing] = useState('');

  const FIELD_LABELS = { nome: 'nome', email: 'email', whatsapp: 'whatsapp', tipo: 'tipo_projeto', orcamento: 'investimento', mensagem: 'mensagem' };
  // Texto da barra da janela, como um terminal mostrando o que está acontecendo
  const barStatus =
    status === 'sending' ? 'POST /api/contato …'
      : status === 'success' ? '200 OK · mensagem entregue'
      : status === 'error' ? 'erro · tente pelo WhatsApp'
      : editing ? `editando: ${editing}`
      : 'aguardando…';

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`ct-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const r = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, t: startedAt.current }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || 'Erro ao enviar.');
      }
      setStatus('success');
      setValues(empty);
    } catch (err) {
      setServerMsg(err.message);
      setStatus('error');
    }
  };

  const fieldProps = (name) => ({
    id: `ct-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    'aria-invalid': Boolean(errors[name]) || undefined,
    'aria-describedby': errors[name] ? `ct-${name}-err` : undefined,
  });

  const Err = ({ name }) =>
    errors[name] ? <span className="field-error" id={`ct-${name}-err`}>{errors[name]}</span> : null;

  const whatsFallback = whatsappLink(
    `Olá, Anabelly! Vim pelo site. ${values.tipo ? `Projeto: ${values.tipo}. ` : ''}${values.mensagem}`.trim(),
  );

  return (
    <section className="contact-section" id="contato">
      <div className="contact-container">
        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow"><Scramble text="contato" /></span>
          <h2>Vamos tirar seu projeto do papel?</h2>
          <p>
            Conte o que você precisa e eu te respondo com os próximos passos e uma proposta sob medida.
            Prefere conversar agora? Me chama no WhatsApp.
          </p>

          <ul className="contact-channels">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <span className="ch-icon"><MessageCircle size={18} aria-hidden="true" /></span>
                <span><small>WhatsApp</small>{SITE.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                <span className="ch-icon"><InstagramIcon size={18} /></span>
                <span><small>Instagram</small>@anabelly_passos</span>
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="ch-icon"><LinkedinIcon size={18} /></span>
                <span><small>LinkedIn</small>Anabelly Passos</span>
              </a>
            </li>
            <li className="ch-static">
              <span className="ch-icon"><MapPin size={18} aria-hidden="true" /></span>
              <span><small>Atendimento</small>{SITE.city}, {SITE.state} e todo o Brasil (online)</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="form-window"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="form-window-bar" aria-hidden="true">
            <span className="dots"><i /><i /><i /></span>
            novo-projeto.form
            <span className={`bar-status bar-${status}`}>
              {barStatus}
              {status === 'idle' && <span className="bar-caret" />}
            </span>
          </div>

          {status === 'success' ? (
            <div className="form-success" role="status">
              <span className="ok-icon"><CircleCheck size={30} aria-hidden="true" /></span>
              <h3>Mensagem enviada!</h3>
              <p>Obrigada pelo contato. Vou ler com atenção e te respondo em breve no e-mail informado.</p>
              <button type="button" className="btn-link" onClick={() => setStatus('idle')}>
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form
              className="form-body"
              onSubmit={onSubmit}
              noValidate
              onFocus={(e) => setEditing(FIELD_LABELS[e.target.name] || '')}
              onBlur={() => setEditing('')}
            >
              <div className="form-row">
                <div className={`field ${errors.nome ? 'has-error' : ''}`}>
                  <label htmlFor="ct-nome">Nome</label>
                  <input type="text" autoComplete="name" maxLength={80} {...fieldProps('nome')} />
                  <Err name="nome" />
                </div>
                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="ct-email">E-mail</label>
                  <input type="email" autoComplete="email" maxLength={160} {...fieldProps('email')} />
                  <Err name="email" />
                </div>
              </div>

              <div className="form-row">
                <div className={`field ${errors.whatsapp ? 'has-error' : ''}`}>
                  <label htmlFor="ct-whatsapp">WhatsApp <span className="opt">(opcional)</span></label>
                  <input type="tel" autoComplete="tel" inputMode="tel" maxLength={30} placeholder="(71) 99999-9999" {...fieldProps('whatsapp')} />
                  <Err name="whatsapp" />
                </div>
                <div className={`field ${errors.tipo ? 'has-error' : ''}`}>
                  <label htmlFor="ct-tipo">Tipo de projeto</label>
                  <select {...fieldProps('tipo')}>
                    <option value="" disabled>Selecione…</option>
                    {TIPOS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                  <Err name="tipo" />
                </div>
              </div>

              <div className={`field ${errors.orcamento ? 'has-error' : ''}`}>
                <label htmlFor="ct-orcamento">Investimento previsto <span className="opt">(opcional)</span></label>
                <select {...fieldProps('orcamento')}>
                  <option value="">Prefiro não informar</option>
                  {ORCAMENTOS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>

              <div className={`field ${errors.mensagem ? 'has-error' : ''}`}>
                <label htmlFor="ct-mensagem">Sobre o projeto</label>
                <textarea
                  rows={5}
                  maxLength={2000}
                  placeholder="Ex.: preciso de um site para minha clínica, com agendamento pelo WhatsApp…"
                  {...fieldProps('mensagem')}
                />
                <Err name="mensagem" />
              </div>

              {/* Campo invisível: pessoas não veem, robôs preenchem */}
              <div className="hp-field" aria-hidden="true">
                <label htmlFor="ct-website">Não preencha</label>
                <input id="ct-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
              </div>

              <div className={`field ${errors.consentimento ? 'has-error' : ''}`}>
                <label className="check" htmlFor="ct-consentimento">
                  <input
                    type="checkbox"
                    id="ct-consentimento"
                    checked={values.consentimento}
                    onChange={set('consentimento')}
                    aria-invalid={Boolean(errors.consentimento) || undefined}
                  />
                  <span>
                    Li a <a href="/privacidade" target="_blank" rel="noopener">Política de Privacidade</a> e autorizo o uso
                    dos meus dados para receber o retorno sobre este contato.
                  </span>
                </label>
                <Err name="consentimento" />
              </div>

              {status === 'error' && (
                <div className="form-alert error" role="alert">
                  {serverMsg}{' '}
                  <a href={whatsFallback} target="_blank" rel="noopener noreferrer">Enviar pelo WhatsApp →</a>
                </div>
              )}

              <button type="submit" className="btn-submit" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <><LoaderCircle size={18} className="spin" aria-hidden="true" /> Enviando…</>
                ) : (
                  <>Enviar mensagem <Send size={17} aria-hidden="true" /></>
                )}
              </button>
              <p className="form-note">conexão segura · dados tratados conforme a LGPD</p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
