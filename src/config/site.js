// Dados centrais do site. Altere aqui e tudo se atualiza (links, WhatsApp, redes).

export const SITE = {
  name: 'Anabelly Passos',
  url: 'https://www.anabellypassos.com.br',
  role: 'Desenvolvedora de sites, sistemas e UI · UX',
  city: 'Salvador',
  state: 'BA',
  // Número no formato internacional, só dígitos: 55 (Brasil) + DDD + número
  whatsappNumber: '5571996158874',
  whatsappDisplay: '(71) 99615-8874',
  // Como o número aparece para quem visita o site em inglês ou espanhol
  whatsappDisplayIntl: '+55 71 99615-8874',
  instagram: 'https://www.instagram.com/anabelly_passos/',
  linkedin: 'https://www.linkedin.com/in/anabelly-passos-a4b44623b/',
  // Cole aqui o link do seu perfil no 99Freelas para aparecer na seção de avaliações
  freelas99: '',
  availability: 'Disponível para novos projetos',
};

// O texto pronto da mensagem vem traduzido de src/i18n (site.whatsappMsg)
export const whatsappLink = (
  text = 'Olá, Anabelly! Vim pelo seu site e gostaria de um orçamento.',
) => `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
