const CONTRATO_DATA = [
  {
    "etapa": "Água e Luz Padrão",
    "descricao": "Agua e Luz Padrão + Barracão",
    "valor": 1500.0,
    "progresso": 1.0
  },
  {
    "etapa": "Água e Luz Padrão",
    "descricao": "Agua e Luz Padrão + Barracão - Refeito",
    "valor": 750.0,
    "progresso": 1.0
  },
  {
    "etapa": "Fundação",
    "descricao": "Marcação de obra, execução de fundação",
    "valor": 7808.0,
    "progresso": 1.0
  },
  {
    "etapa": "Alvenaria",
    "descricao": "Execução de alvenaria da casa e da garagem",
    "valor": 36000.0,
    "progresso": 0.95
  },
  {
    "etapa": "Contra Piso",
    "descricao": "Contra-piso na casa, garagem, espaço gourmet e calçadas",
    "valor": 7051.2,
    "progresso": 0.6
  },
  {
    "etapa": "Sobre Piso",
    "descricao": "Piso frio na casa, na garagem, espaço gourmet e nas calçadas",
    "valor": 11000.0,
    "progresso": 0.1
  },
  {
    "etapa": "Reboco",
    "descricao": "Reboco na casa e na garagem",
    "valor": 48000.0,
    "progresso": 0.9
  },
  {
    "etapa": "Contra Marcos",
    "descricao": "Contra-marco em portas e janelas",
    "valor": 3000.0,
    "progresso": 1.0
  },
  {
    "etapa": "Lajes",
    "descricao": "Execução de lajes",
    "valor": 24000.0,
    "progresso": 1.0
  },
  {
    "etapa": "Telhado",
    "descricao": "Execução de telhado",
    "valor": 15000.0,
    "progresso": 0.8
  },
  {
    "etapa": "soleiras e pingadeiras",
    "descricao": "Execução de soleiras e pingadeiras",
    "valor": 1680.0,
    "progresso": 0.9
  },
  {
    "etapa": "Elétrica",
    "descricao": "Execução de Elétrica",
    "valor": 30000.0,
    "progresso": 0.95
  },
  {
    "etapa": "Hidráulica",
    "descricao": "Execução de Hidráulica",
    "valor": 30000.0,
    "progresso": 0.95
  },
  {
    "etapa": "Ar Condicionado",
    "descricao": "Execução de infra-estrutura para ar-condicionado",
    "valor": 1060.8,
    "progresso": 1.0
  },
  {
    "etapa": "Pisos e Revestimentos",
    "descricao": "Colocação de pisos e revestimentos",
    "valor": 24000.0,
    "progresso": 0.1
  },
  {
    "etapa": "Louças e Metais",
    "descricao": "Colocação de louças e metais",
    "valor": 1700.0,
    "progresso": 0.0
  },
  {
    "etapa": "Escadas",
    "descricao": "Escada Principal da Casa, Garagem e entrada da Casa",
    "valor": 10000.0,
    "progresso": 0.5
  },
  {
    "etapa": "Fossas",
    "descricao": "Execução das fossas sépticas",
    "valor": 5700.0,
    "progresso": 0.85
  },
  {
    "etapa": "Entrada de Carros",
    "descricao": "Execução da entrada de carros, com piso acabado.",
    "valor": 4000.0,
    "progresso": 0.0
  },
  {
    "etapa": "Muro",
    "descricao": "Execução de todo o muro da casa",
    "valor": 46558.0,
    "progresso": 0.95
  },
  {
    "etapa": "Finalização",
    "descricao": "Finalização de todas as etapas e realização da limpeza final da obra",
    "valor": 15000.0,
    "progresso": 0.0
  }
];
const PAGAMENTOS_DATA = [
  {
    "data": "2026-03-16",
    "etapa": "Água e Luz Padrão",
    "descricao": "Agua e Luz Padrão",
    "sacado": "Michel",
    "valor": 1550.0
  },
  {
    "data": "2026-03-26",
    "etapa": "Água e Luz Padrão",
    "descricao": "Agua e Luz Padrão Refeito",
    "sacado": "Michel",
    "valor": 750.0
  },
  {
    "data": "2026-03-27",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Michel",
    "valor": 5050.0
  },
  {
    "data": "2026-05-02",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Michel",
    "valor": 9000.0
  },
  {
    "data": "2026-05-28",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Iasmin",
    "valor": 19000.0
  },
  {
    "data": "2026-06-26",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Iasmin",
    "valor": 12200.0
  },
  {
    "data": "2026-07-11",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Michel",
    "valor": 19650.0
  },
  {
    "data": "2026-07-24",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Iasmin",
    "valor": 15000.0
  },
  {
    "data": "2026-08-15",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Michel",
    "valor": 18000.0
  },
  {
    "data": "2026-08-29",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 14000.0
  },
  {
    "data": "2026-09-21",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 17000.0
  },
  {
    "data": "2026-10-09",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 14440.0
  },
  {
    "data": "2026-10-26",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 7200.0
  },
  {
    "data": "2026-11-09",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 22150.0
  },
  {
    "data": "2026-11-23",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 10527.0
  },
  {
    "data": "2026-12-01",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 17000.0
  },
  {
    "data": "2026-12-22",
    "etapa": "Adiantamento",
    "descricao": "Adiantamento Reginaldo",
    "sacado": "Valter",
    "valor": 23000.0
  }
];
