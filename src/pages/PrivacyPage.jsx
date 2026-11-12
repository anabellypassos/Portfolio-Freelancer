import React from 'react';
import PageShell from './PageShell.jsx';
import { SITE, whatsappLink } from '../config/site';
import Scramble from '../components/Scramble/Scramble.jsx';

// Modelo de política baseado na LGPD (Lei 13.709/2018). Revise e adapte se precisar.
const PrivacyPage = () => (
  <PageShell title="Política de Privacidade · Anabelly Passos">
    <article className="legal">
      <span className="eyebrow"><Scramble text="lgpd" /></span>
      <h1>Política de Privacidade</h1>
      <p className="updated">Última atualização: 12 de novembro de 2026</p>

      <p>
        Este site é mantido por <strong>Anabelly Passos</strong>, desenvolvedora web em {SITE.city} ({SITE.state}),
        responsável (controladora) pelos dados pessoais tratados aqui. Esta página explica, de forma direta,
        quais dados são coletados, por que e quais são os seus direitos, conforme a Lei Geral de Proteção de
        Dados (Lei nº 13.709/2018).
      </p>

      <h2>1. Quais dados são coletados</h2>
      <ul>
        <li><strong>Formulário de orçamento:</strong> nome, e-mail, WhatsApp (opcional), tipo de projeto, faixa de investimento (opcional) e a mensagem que você escrever.</li>
        <li><strong>Formulário de avaliação:</strong> nome (como você quiser que apareça), projeto (opcional), nota e comentário.</li>
        <li><strong>Dados técnicos:</strong> para bloquear spam, o endereço IP é convertido em um código irreversível e guardado por no máximo 1 hora. O site não usa cookies de rastreamento nem ferramentas de publicidade.</li>
      </ul>

      <h2>2. Para que os dados são usados</h2>
      <ul>
        <li>Responder ao seu contato e preparar uma proposta (procedimentos preliminares a um contrato, art. 7º, V).</li>
        <li>Publicar a sua avaliação no site, somente com a sua autorização (consentimento, art. 7º, I).</li>
        <li>Proteger o site contra abusos e envios automáticos (legítimo interesse, art. 7º, IX).</li>
      </ul>
      <p>Seus dados nunca são vendidos nem usados para enviar propaganda sem o seu pedido.</p>

      <h2>3. Com quem os dados são compartilhados</h2>
      <p>Apenas com serviços necessários para o site funcionar, que seguem padrões de segurança:</p>
      <ul>
        <li><strong>Vercel</strong> — hospedagem do site e das funções do formulário.</li>
        <li><strong>Resend</strong> — envio das mensagens do formulário para o meu e-mail.</li>
        <li><strong>Upstash</strong> — armazenamento das avaliações.</li>
        <li><strong>Google</strong> — fontes do site e exibição das avaliações do Google Maps.</li>
      </ul>
      <p>Alguns desses serviços podem armazenar dados fora do Brasil, com as garantias previstas na LGPD.</p>

      <h2>4. Por quanto tempo</h2>
      <ul>
        <li>Mensagens de contato: pelo tempo necessário para o atendimento e eventual contrato.</li>
        <li>Avaliações publicadas: até você pedir a remoção. Avaliações não aprovadas são apagadas automaticamente em até 60 dias.</li>
      </ul>

      <h2>5. Seus direitos</h2>
      <p>
        Você pode, a qualquer momento, pedir para confirmar, acessar, corrigir, excluir seus dados ou retirar
        o consentimento da publicação da sua avaliação (art. 18 da LGPD).
      </p>

      <h2>6. Segurança</h2>
      <p>
        O site usa conexão criptografada (HTTPS), cabeçalhos de segurança e validação de todos os dados
        enviados. O acesso às mensagens e avaliações é restrito a mim.
      </p>

      <h2>7. Contato</h2>
      <p>
        Para exercer seus direitos ou tirar dúvidas sobre privacidade, fale comigo pelo{' '}
        <a href={whatsappLink('Olá, Anabelly! Tenho uma solicitação sobre meus dados pessoais.')} target="_blank" rel="noopener noreferrer">
          WhatsApp {SITE.whatsappDisplay}
        </a>{' '}
        ou pelo <a href="/#contato">formulário de contato</a>.
      </p>
    </article>
  </PageShell>
);

export default PrivacyPage;
