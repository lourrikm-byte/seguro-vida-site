export const BRAND = "Zelo";

export const personas = [
  {
    nome: "Renda familiar",
    protege: "A renda que sustenta a casa",
    pergunta: "Se a sua renda parar, por quantos anos sua família está coberta?",
  },
  {
    nome: "Financiamento",
    protege: "A quitação do imóvel",
    pergunta: "A casa fica para a família, não a dívida dela.",
  },
  {
    nome: "Sucessão",
    protege: "Herança sem desgaste",
    pergunta: "Herança sem inventário arrastado nem partilha forçada de bens.",
  },
  {
    nome: "Sócios",
    protege: "A continuidade do negócio",
    pergunta: "Se um sócio falta, o negócio continua de pé?",
  },
];

export const quandoDizemosNao = [
  {
    titulo: "Você já tem cobertura pelo trabalho",
    texto:
      "Se o seguro em grupo da sua empresa já cobre o que sua família precisa, a gente fala — e te ajuda a confirmar isso antes de vender qualquer coisa.",
  },
  {
    titulo: "O prêmio aperta o seu mês",
    texto:
      "Se não couber com folga, reduzimos a cobertura ou recuamos. Proteção que aperta o orçamento vira o primeiro cancelamento.",
  },
  {
    titulo: "Você está decidindo com medo, não com plano",
    texto:
      "Um susto recente não é a hora certa de assinar. A gente prefere que você volte quando a decisão for sua, não do medo.",
  },
];

export const faq = {
  geral: [
    {
      q: `O que é a ${BRAND}?`,
      a: `A ${BRAND} é uma corretora de seguros. A gente ajuda você a entender do que a sua família precisa, dimensionar a cobertura certa e acompanhar o plano com consultores especializados. A tecnologia tira a burocracia do caminho; quem cuida do seu caso é gente de verdade.`,
    },
    {
      q: `A ${BRAND} é uma seguradora?`,
      a: `Não. A ${BRAND} é corretora: trabalhamos com seguradoras autorizadas pela SUSEP e cuidamos do seu caso do primeiro contato ao pagamento do sinistro.`,
    },
    {
      q: "Por que contratar por uma corretora e não direto com o banco?",
      a: "O banco vende o produto que ele tem. A corretora compara entre seguradoras e monta a cobertura para o seu caso, não para a meta do caixa.",
    },
  ],
  tipos: [
    {
      q: "Seguro de vida é a mesma coisa que previdência?",
      a: "Não. Previdência é poupança de longo prazo para você mesmo. Seguro de vida é proteção: paga para quem depende de você se algo acontecer com você.",
    },
    {
      q: "Qual a diferença entre vida inteira e temporário?",
      a: "O temporário cobre um período definido (ex.: até os filhos serem independentes) com prêmio mais baixo. O vida inteira acompanha a vida toda. O consultor te mostra as duas contas.",
    },
    {
      q: "Preciso fazer exame médico?",
      a: "Depende do valor de cobertura e da sua idade. Muitas contratações são só com declaração de saúde, 100% digital.",
    },
  ],
  sinistro: [
    {
      q: "A seguradora realmente paga?",
      a: "Sim — e é por isso que mostramos aqui histórias reais de famílias que receberam o valor, não só números de marketing. O prazo e as condições de pagamento estão na apólice, sem letra miúda.",
    },
    {
      q: "Quanto tempo demora para a família receber?",
      a: "O prazo varia por seguradora e tipo de sinistro, mas é informado antes da contratação — nunca é surpresa depois.",
    },
    {
      q: "O que pode fazer a seguradora negar a cobertura?",
      a: "Principalmente omitir informação de saúde na contratação. Por isso o consultor te ajuda a preencher a declaração com cuidado, não só rápido.",
    },
  ],
};

export const depoimentos = [
  {
    nome: "Fernanda R.",
    papel: "Beneficiária, recebeu o sinistro",
    consultor: "atendida por Marcos Lima",
    texto:
      "O dinheiro chegou no prazo que o consultor tinha explicado. Deu para quitar o que faltava da casa e manter as crianças na mesma escola.",
  },
  {
    nome: "Diego A.",
    papel: "Beneficiário, recebeu o sinistro",
    consultor: "atendido por Camila Duarte",
    texto:
      "Em nenhum momento senti que era burocracia escondida. Tudo que o consultor tinha dito na contratação aconteceu igual na hora do sinistro.",
  },
  {
    nome: "Patrícia M.",
    papel: "Cliente, renda familiar",
    consultor: "atendida por Marcos Lima",
    texto:
      "Gostei porque ele não tentou me vender a cobertura mais cara. Me mostrou o que eu realmente precisava para os próximos 15 anos.",
  },
];

export const operacional = [
  {
    componente: "Formulário curto",
    funcao: "Qualifica o lead (o que proteger, horário)",
  },
  {
    componente: "E-book (infoproduto)",
    funcao: "Eleva consciência e monetiza o topo de funil",
  },
  {
    componente: "CRM + roteamento",
    funcao: "Atribui o lead a um consultor específico",
  },
  {
    componente: "IA de dúvidas",
    funcao: "Responde perguntas repetidas antes do humano entrar",
  },
  {
    componente: "Assinatura + KYC digital",
    funcao: "Declaração de saúde e apólice 100% digitais",
  },
  {
    componente: "Pós-venda",
    funcao: "Revisão periódica da cobertura",
  },
];
