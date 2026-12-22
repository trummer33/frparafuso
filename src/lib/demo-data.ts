/**
 * Catálogo de demonstração — FR Parafusos.
 *
 * Dados fictícios de EXEMPLO para visualizar a vitrine.
 * Substitua pelos produtos reais cadastrados no painel antes do lançamento.
 */

export interface DemoProduct {
  id: string;
  name: string;
  collection: string;
  subtitle: string;
  description: string;
  tags: string[];
  price: number | null;
  image: string | null;
  orientation?: string;
  featured?: boolean;
}

export interface DemoCollection {
  name: string;
  items: DemoProduct[];
}

export const DEMO_WHATSAPP = "5567998146621"; // FR Parafusos — (67) 99814-6621

export const DEMO_COLLECTIONS: DemoCollection[] = [
  {
    name: "Parafusos",
    items: [
      {
        id: "psx-cabeca",
        name: "Parafuso Sextavado",
        collection: "Parafusos",
        image: null,
        subtitle: "ABNT · Classe 8.8 · Zincado",
        description:
          "Parafuso sextavado em aço zincado, cabeça sextavada, rotação métrica. Medidas comuns de M6 a M20.",
        tags: ["Zincado", "Classe 8.8", "Métrico"],
        price: null,
        featured: true,
        orientation: "Confirme a medida (diâmetro × comprimento) e a quantidade pelo WhatsApp antes de fechar o pedido.",
      },
      {
        id: "fr-bussola",
        name: "Parafuso Fusor",
        collection: "Parafusos",
        image: null,
        subtitle: "Forro · Madeira · Aço",
        description:
          "Parafuso fusor com ponta autoperfurante, indicado para fixação em perfis metálicos e forro.",
        tags: ["Autoperfurante", "Aço"],
        price: null,
      },
      {
        id: "ps-wood",
        name: "Parafuso para Madeira",
        collection: "Parafusos",
        image: null,
        subtitle: "Fenda · Fosco · Gold",
        description:
          "Parafuso rosca parcial para madeira, acabamento fosco, cabeça chata com fenda.",
        tags: ["Fenda", "Fosco"],
        price: null,
      },
      {
        id: "ps-self",
        name: "Parafuso Autoperfurante",
        collection: "Parafusos",
        image: null,
        subtitle: "Telha · Metal",
        description:
          "Parafuso autoperfurante com ponteira de broca, para fixação direta em telhas metálicas.",
        tags: ["Telha", "Broca"],
        price: null,
      },
      {
        id: "ps-maq",
        name: "Parafuso Máquina",
        collection: "Parafusos",
        image: null,
        subtitle: "Roça inteira · Zincado",
        description:
          "Parafuso máquina com roca inteira, cabeça sextavada, para fixações em metal.",
        tags: ["Roça inteira", "Zincado"],
        price: null,
      },
    ],
  },
  {
    name: "Porcas",
    items: [
      {
        id: "pc-hex",
        name: "Porca Sextavada",
        collection: "Porcas",
        image: null,
        subtitle: "ABNT · Din 934",
        description:
          "Porca sextavada métrica em aço, rosca normal, various medidas de M4 a M24.",
        tags: ["Sextavada", "Zincada"],
        price: null,
        featured: true,
      },
      {
        id: "pc-trava",
        name: "Porca de Trava",
        collection: "Porcas",
        image: null,
        subtitle: "Nylon Insert",
        description:
          "Porca sextavada com anel de nylon para travamento, resistente à vibração.",
        tags: ["Trava", "Nylon"],
        price: null,
      },
      {
        id: "pc-por",
        name: "Porca em U",
        collection: "Porcas",
        image: null,
        subtitle: "Tecnologia · Galvanizada",
        description:
          "Porca em U para fixação em perfis e estruturas, acabamento galvanizado.",
        tags: ["Galvanizada", "Estrutura"],
        price: null,
      },
    ],
  },
  {
    name: "Arruelas",
    items: [
      {
        id: "ar-lisa",
        name: "Arruela Lisa",
        collection: "Arruelas",
        image: null,
        subtitle: "Aço · Zincada",
        description:
          "Arruela lisa para distribuição de carga, medida métrica padrão.",
        tags: ["Lisa", "Zincada"],
        price: null,
      },
      {
        id: "ar-dente",
        name: "Arruela de Dente",
        collection: "Arruelas",
        image: null,
        subtitle: "Dente externo · Zincada",
        description:
          "Arruela de dente externo para maior aderência contra vibração.",
        tags: ["Dente", "Anti-vibração"],
        price: null,
      },
      {
        id: "ar-onda",
        name: "Arruela de Onda",
        collection: "Arruelas",
        image: null,
        subtitle: "Elástica",
        description:
          "Arruela de onda elástica para compensar folgas e manter tensão.",
        tags: ["Elástica"],
        price: null,
      },
    ],
  },
  {
    name: "Buchas e Fixadores",
    items: [
      {
        id: "bu-nylon",
        name: "Bucha de Nylon",
        collection: "Buchas e Fixadores",
        image: null,
        subtitle: "Alvenaria",
        description:
          "Bucha de nylon para alvenaria e concreto, com parafuso compatível.",
        tags: ["Nylon", "Alvenaria"],
        price: null,
        featured: true,
      },
      {
        id: "bu-chumbadora",
        name: "Bucha Chumbadora",
        collection: "Buchas e Fixadores",
        image: null,
        subtitle: "Presa",
        description:
          "Bucha chumbadora metálica para paredes ocas e alvenaria.",
        tags: ["Chumbadora", "Metálica"],
        price: null,
      },
      {
        id: "fx-borracha",
        name: "Ponta de Fixação em Borracha",
        collection: "Buchas e Fixadores",
        image: null,
        subtitle: "Vedação",
        description:
          "Ponta de fixação em borracha para vedação e absorção de impacto.",
        tags: ["Borracha", "Vedação"],
        price: null,
      },
    ],
  },
  {
    name: "Ferramentas",
    items: [
      {
        id: "ft-chave",
        name: "Jogo de Chaves Combinadas",
        collection: "Ferramentas",
        image: null,
        subtitle: "Aço · Cromo",
        description:
          "Jogo de chaves combinadas em aço cromo-vanádio, medidas métricas.",
        tags: ["Cromo-vanádio", "Jogo"],
        price: null,
      },
      {
        id: "ft-fita",
        name: "Fita Veda Rosca",
        collection: "Ferramentas",
        image: null,
        subtitle: "PTEE",
        description:
          "Fita veda rosca em PTEE para vedação de conexões roscadas.",
        tags: ["PTEE", "Vedação"],
        price: null,
      },
      {
        id: "ft-serra",
        name: "Serra Copo",
        collection: "Ferramentas",
        image: null,
        subtitle: " Madeira · Metal",
        description:
          "Serra copo para furos em madeira e chapas finas.",
        tags: ["Copo", "Corte"],
        price: null,
      },
    ],
  },
  {
    name: "Acessórios",
    items: [
      {
        id: "ac-cantoneira",
        name: "Cantoneira Metálica",
        collection: "Acessórios",
        image: null,
        subtitle: "Galvanizada",
        description:
          "Cantoneira galvanizada para reforço estrutural e fixações.",
        tags: ["Galvanizada", "Estrutura"],
        price: null,
      },
      {
        id: "ac-parafuso-roseta",
        name: "Parafuso com Roseta",
        collection: "Acessórios",
        image: null,
        subtitle: "Acabamento",
        description:
          "Parafuso com roseta para acabamento em fixações aparentes.",
        tags: ["Roseta", "Acabamento"],
        price: null,
      },
    ],
  },
];