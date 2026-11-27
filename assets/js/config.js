/* ==========================================================================
   VISUAL MARKETING & GRÁFICA — CONFIGURAÇÃO CENTRAL
   Fontes (conferidas em 27/11/2026):
   • Instagram @visual.mkt.penha (bio, linhas de serviço, fotos de trabalhos)
   • Linktree linktr.ee/visual.mkt.penha (WhatsApp de orçamentos, Facebook, rota)
   • Perfil da Empresa no Google (endereço, horários, nota, avaliação, descrição)
   ========================================================================== */
window.SITE_CONFIG = {
  business: {
    name: 'Visual Marketing & Gráfica',
    short: 'Visual',
    slogan: 'Quem é visto vende mais.',
    years: 28,
    region: 'Penha, Balneário Piçarras e região',
  },

  contact: {
    whatsapp: { number: '5547992776091', display: '(47) 99277-6091' },
    instagram: { handle: '@visual.mkt.penha', url: 'https://www.instagram.com/visual.mkt.penha' },
    facebook: { label: 'visual.mkt.penha', url: 'https://www.facebook.com/visual.mkt.penha' },
  },

  messages: {
    general: 'Olá! Vim pelo site da Visual e gostaria de fazer um orçamento.',
    service: 'Olá! Vim pelo site da Visual e gostaria de um orçamento de {servico}.',
  },

  address: {
    street: 'Av. Nereu Ramos, 345',
    district: 'Centro',
    city: 'Penha',
    state: 'SC',
    zip: '88385-000',
    mapsLink: 'https://g.page/visualpenha', // link oficial "Como chegar" do Linktree
    mapsQuery: 'Visual Marketing & Gráfica, Av. Nereu Ramos, 345 - Centro, Penha - SC',
  },

  // Seg a sex com intervalo de almoço (Google). days: 0 = domingo … 6 = sábado
  hours: [
    { label: 'Segunda a sexta', days: [1, 2, 3, 4, 5], ranges: [['08:30', '12:00'], ['13:30', '17:30']] },
    { label: 'Sábado e domingo', days: [6, 0], ranges: [] },
  ],

  rating: { value: '4,9', count: 239, source: 'Google', checkedAt: 'novembro de 2026' },

  // Linhas da bio do Instagram + lista de serviços da descrição no Google
  categories: [
    {
      name: 'Comercial',
      text: 'Fachadas, placas de sinalização, adesivos de vitrine, banners, faixas, lonas e perfurados.',
      items: ['Placas de sinalização', 'Adesivos', 'Banners e faixas', 'Lonas e perfurados', 'Windbanners'],
      topic: 'comunicação visual para empresa',
    },
    {
      name: 'Veículos',
      text: 'Envelopamento e adesivagem de carros, vans e frotas para a marca rodar pela cidade.',
      items: ['Envelopamento', 'Adesivos para veículos', 'Plotagens'],
      topic: 'adesivagem de veículo',
    },
    {
      name: 'Gráfica',
      text: 'Material impresso para o dia a dia: cartões de visita, flyers, folders e cardápios.',
      items: ['Cartões de visita', 'Flyers e folders', 'Cardápios', 'Material gráfico'],
      topic: 'material gráfico',
    },
    {
      name: 'Eventos & Decor',
      text: 'Comunicação visual para eventos e decoração de ambientes com adesivos e impressos.',
      items: ['Eventos', 'Decoração com adesivos', 'Impressão digital'],
      topic: 'eventos e decoração',
    },
  ],

  // Fotos de trabalhos publicadas no Instagram (assets/img/trabalhos/)
  works: [
    { src: 'assets/img/trabalhos/van-envelopada', alt: 'Van com envelopamento completo da Visual', tag: 'Veículos' },
    { src: 'assets/img/trabalhos/fachada-placas', alt: 'Fachada comercial com placas de sinalização', tag: 'Comercial' },
    { src: 'assets/img/trabalhos/cardapios', alt: 'Cardápios impressos sobre a mesa', tag: 'Gráfica' },
    { src: 'assets/img/trabalhos/veiculo-adesivado', alt: 'Capô de carro com adesivo de empresa', tag: 'Veículos' },
    { src: 'assets/img/trabalhos/adesivos-porta-copos', alt: 'Adesivos e porta-copos personalizados de hamburgueria', tag: 'Gráfica' },
    { src: 'assets/img/trabalhos/cardapio-mesa', alt: 'Cardápio impresso em restaurante', tag: 'Gráfica' },
  ],

  steps: [
    { title: 'Orçamento', text: 'Mande pelo WhatsApp o que você precisa, medidas e quantidade.' },
    { title: 'Arte', text: 'A arte é preparada e ajustada com você antes de imprimir.' },
    { title: 'Produção', text: 'Impressão e acabamento do material na gráfica.' },
    { title: 'Pronto', text: 'Seu material pronto para você ser visto e vender mais.' },
  ],

  reviews: {
    enabled: true,
    tags: ['trabalho', 'arte', 'preço'],
    items: [
      { author: 'Adriana G.', text: 'O trabalho, arte, material, são ótimos e o preço é acessível.' },
    ],
  },

  faq: [
    { q: 'Como faço um orçamento?', a: 'Pelo WhatsApp {whatsapp}. Envie o tipo de material, medidas e quantidade.' },
    { q: 'Vocês fazem a arte?', a: 'Sim, a arte pode ser feita pela equipe da Visual. Combine os detalhes no orçamento.' },
    { q: 'Atendem quais cidades?', a: 'Penha, Balneário Piçarras e região.' },
    { q: 'Qual o horário de atendimento?', a: '{horarios}' },
    { q: 'Onde fica a gráfica?', a: 'Na {endereco}.' },
  ],
};
