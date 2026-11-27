# Guia de configuração do site

Tudo que foi alterado já está no código. Para o **formulário** e as **avaliações** funcionarem de verdade, falta conectar 3 serviços gratuitos na Vercel (uns 20 minutos no total). Enquanto isso não for feito, o site funciona normalmente: o formulário mostra o botão do WhatsApp como alternativa e as avaliações do 99Freelas continuam aparecendo.

---

## 1. Publicar as mudanças

```bash
npm run dev          # ver o site no seu computador (http://localhost:5173)
git add .
git commit -m "Novo layout, SEO, formulário e avaliações"
git push             # a Vercel publica sozinha
```

> O formulário e as avaliações usam as funções da pasta `/api`, que só rodam na Vercel.
> Para testá-las no computador, use `npx vercel dev` em vez de `npm run dev`.

Onde colocar as variáveis: **Vercel → seu projeto → Settings → Environment Variables**.
Depois de adicionar ou mudar variáveis, faça um **Redeploy** (aba Deployments → ⋯ → Redeploy).
A lista completa está em `.env.example`.

---

## 2. Formulário de orçamento (Resend)

1. Crie uma conta grátis em **resend.com** (use o e-mail onde quer receber os pedidos).
2. Menu **API Keys → Create API Key** → copie a chave.
3. Na Vercel, crie:
   - `RESEND_API_KEY` = a chave copiada
   - `CONTACT_TO_EMAIL` = o e-mail da sua conta Resend
   - `SITE_URL` = `https://www.anabellypassos.com.br`
4. Redeploy. Pronto: cada pedido chega no seu e-mail, e é só clicar em "Responder" para falar com o cliente.

**Opcional (mais profissional):** em Resend → Domains, adicione `anabellypassos.com.br`, copie os registros DNS para o **Registro.br** (ou para onde estiver o DNS) e depois crie `CONTACT_FROM_EMAIL` = `Site <contato@anabellypassos.com.br>`.

---

## 3. Avaliações próprias com aprovação

1. Vercel → seu projeto → aba **Storage** → **Create Database** → **Upstash for Redis** (plano Free) → conecte ao projeto.
   As variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` são criadas sozinhas.
2. Crie `REVIEW_SECRET` com uma senha longa e aleatória (40+ caracteres). Para gerar uma, rode no terminal:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
3. Redeploy.

**Como funciona:** o cliente avalia em `/avaliar` → você recebe um e-mail com o botão **Revisar e aprovar** → ao aprovar, a avaliação aparece no site em até 5 minutos. O mesmo link permite remover depois.

### Link para mandar aos clientes

```
https://www.anabellypassos.com.br/avaliar?cliente=NOME&projeto=NOME-DO-PROJETO
```

Exemplo: `https://www.anabellypassos.com.br/avaliar?cliente=Maria%20S.&projeto=Site%20da%20Clinica`
(o nome e o projeto já vêm preenchidos; use `%20` no lugar dos espaços).

Mensagem pronta para o WhatsApp:

> Oi, [Nome]! Foi um prazer trabalhar no seu projeto Se puder, me conta como foi a experiência? Leva menos de 1 minuto e me ajuda muito: [link]

Depois de enviar, a página convida o cliente a avaliar também no Google.

---

## 4. Avaliações do Google (Perfil da Empresa)

1. Acesse **console.cloud.google.com** → crie um projeto.
2. Ative a API **Places API (New)**. O Google pede um cartão para ativar o faturamento, mas tem uma cota gratuita mensal. Como o site guarda o resultado por 12 horas, o uso fica em torno de 60 consultas por mês.
3. Em **APIs e serviços → Credenciais → Criar credencial → Chave de API**. Em "Restrições de API", limite a chave à **Places API (New)**.
4. Descubra o **Place ID** do seu perfil em: developers.google.com/maps/documentation/places/web-service/place-id (pesquise o nome do seu perfil no mapa).
5. Na Vercel, crie `GOOGLE_PLACES_API_KEY` e `GOOGLE_PLACE_ID`, depois faça o Redeploy.

A nota e as avaliações do Google aparecem sozinhas na seção "O que dizem meus clientes". O Google libera no máximo as 5 avaliações mais relevantes pela API.

---

## 5. Aparecer no Google (faça isto logo após publicar)

1. **Google Search Console** (search.google.com/search-console): adicione a propriedade de **Domínio** `anabellypassos.com.br` e verifique pelo registro TXT no Registro.br.
2. Em **Sitemaps**, envie: `https://www.anabellypassos.com.br/sitemap.xml`.
3. Em **Inspeção de URL**, cole a página inicial e clique em **Solicitar indexação**.
4. No **Perfil da Empresa no Google**: coloque o link do site, a categoria "Web designer" ou "Desenvolvedor de sites", a área atendida (Salvador e Brasil) e peça avaliações aos clientes.
5. Coloque o link do site na bio do Instagram, no LinkedIn e no perfil do 99Freelas. Links de outros sites para o seu ajudam bastante no ranqueamento.
6. Teste a imagem de compartilhamento colando o link em uma conversa do WhatsApp.

O Google pode levar de alguns dias a algumas semanas para indexar e posicionar o site. Buscas pelo seu nome costumam aparecer primeiro; termos concorridos como "desenvolvedora de sites Salvador" levam mais tempo e dependem também das avaliações e dos links externos.

---

## 6. Onde editar as coisas

| O quê | Arquivo |
|---|---|
| WhatsApp, Instagram, LinkedIn, link do 99Freelas, texto "Disponível…" | `src/config/site.js` |
| Tecnologias da faixa animada | `src/components/TechStack/TechStack.jsx` |
| Frases do terminal (seção Sobre) | `src/components/Terminal/Terminal.jsx` |
| Avaliações do 99Freelas | `src/data/testimonials.js` |
| Faixas de orçamento do formulário | `src/components/Contact/Contact.jsx` e `api/contato.js` (precisam ser iguais) |
| Projetos do portfólio | `src/components/portfolio/portfolio.jsx` |
| Título e descrição no Google | `index.html` |

### Arquivos antigos que podem ser apagados

Estes arquivos não são mais usados (foram trocados por versões em WebP, até 98% menores):

- `src/assets/fundo-1.svg`, `fundo-2.svg`, `fundo-3.svg`, `Capturar.PNG`
- `src/assets/imgAbout/` e `src/assets/imag-projects/`
- `src/components/Testimonials/` (substituído por `Reviews`)
- No `package.json`, as dependências `swiper` e `sass` não são mais usadas: `npm uninstall swiper sass`

## Idiomas (português, inglês e espanhol)

O site tem três endereços, um por idioma. Isso é o que o Google recomenda para sites em mais de um idioma:

| Idioma | Endereço | Textos da página | Título, descrição e dados para o Google |
|---|---|---|---|
| Português | `/` | `src/i18n/pt.js` | `index.html` |
| Inglês | `/en` | `src/i18n/en.js` | `en/index.html` |
| Espanhol | `/es` | `src/i18n/es.js` | `es/index.html` |

- **Para mudar um texto:** edite o mesmo item nos três arquivos de `src/i18n`. Todos têm a mesma estrutura.
- **Para mudar título ou descrição no Google:** edite o `<title>` e a `description` do HTML do idioma. Mude também `og:title`/`og:description` (pré-visualização no WhatsApp/LinkedIn) e o bloco `application/ld+json`.
- **Para cada idioma ser indexado:** os três HTML apontam uns para os outros com `<link rel="alternate" hreflang="...">`. O `public/sitemap.xml` lista as três versões. Depois de publicar, reenvie o sitemap no Google Search Console.
- **Imagens de compartilhamento:** `public/og-image.jpg` (PT), `og-image-en.jpg` e `og-image-es.jpg`.
- **E-mails do formulário:** quando alguém usa o site em inglês ou espanhol, o assunto chega com `[Inglês]` ou `[Espanhol]`. No corpo vem a linha "Idioma do site".
- As páginas `/avaliar` e `/privacidade` continuam só em português.
