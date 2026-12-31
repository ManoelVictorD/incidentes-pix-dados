// extra.js - lógica pura do dashboard de incidentes Pix (nível hard).
// Recorte declarado: 17 registros com fonte e data por caso, reunidos
// em 22/12/2026, dentro da série oficial de 27 incidentes desde 2020
// e 7 só em 2026. Grandezas nunca se somam: chaves, pessoas e
// cadastros são medidas diferentes do mesmo ou de outro incidente.
// Campo não publicado pela fonte e lista vazia declarada, nunca zero.

const SERIE = {
  totalDesde2020: 27,
  casos2026: 7,
  coletadoEm: '2026-12-22',
  fonte: 'Banco Central, nota de 22/12/2026, via Agencia Brasil e TI Inside; registro público de incidentes reunido caso a caso',
};

export const CASOS = [
  {
    "codigo": "TESOURO",
    "orgao": "Secretaria do Tesouro Nacional",
    "sistema": "portal e-Serviços",
    "natureza": "executivo",
    "metrica": "cadastros",
    "valor": 30000,
    "aproximado": true,
    "ano": 2026,
    "acessoInicio": null,
    "acessoFim": null,
    "periodo": "identificado em 04/11/2026, início não publicado",
    "aviso": "2026-11-12",
    "diasAteAviso": null,
    "campos": [
      "nome",
      "CPF",
      "e-mail cadastrado"
    ],
    "nota": "Mesmo incidente do registro em chaves, outra base e outra grandeza: cerca de 30 mil cadastros do e-Serviços. Cadastro não e chave nem pessoa confirmada.",
    "fonte": "Secretaria do Tesouro Nacional, comunicado de 13/11/2026",
    "dataFonte": "13/11/2026"
  },
  {
    "codigo": "MP-PR",
    "orgao": "Ministério Público do Paraná",
    "sistema": "sistema de consulta a bases cadastrais de órgãos públicos",
    "natureza": "ministerio-publico",
    "metrica": "cadastros",
    "valor": 12000,
    "aproximado": true,
    "ano": 2026,
    "acessoInicio": "2026-08-03",
    "acessoFim": "2026-08-28",
    "periodo": "03 a 28/08/2026",
    "aviso": "2026-12-16",
    "diasAteAviso": 110,
    "campos": [
      "identificadores consultados (CPF, CNPJ e chaves Pix)",
      "retorno integral em 748 consultas"
    ],
    "nota": "No minimo 12 mil identificadores distintos consultados, com retorno integral dos dados de chaves Pix em 748 consultas. O total exato de pessoas seguia em consolidação na página do comunicado: identificador consultado não e pessoa atingida.",
    "fonte": "MPPR, página do comunicado do incidente, dezembro de 2026",
    "dataFonte": "dezembro de 2026"
  },
  {
    "codigo": "CNJ",
    "orgao": "Conselho Nacional de Justiça",
    "sistema": "Sisbajud, busca de ativos do Judiciário",
    "natureza": "judiciario",
    "metrica": "chaves",
    "valor": 46893242,
    "aproximado": false,
    "ano": 2025,
    "acessoInicio": "2025-07-20",
    "acessoFim": "2025-07-21",
    "periodo": "20 e 21/07/2025",
    "aviso": "2025-07-23",
    "diasAteAviso": 2,
    "campos": [
      "nome",
      "CPF",
      "chave Pix",
      "instituição financeira",
      "agência",
      "número e tipo da conta",
      "datas de criação da chave"
    ],
    "nota": "Maior incidente da série: captura criminosa de credenciais de usuários do Sisbajud. O Banco Central classificou o impacto potencial como baixo e divulgou por transparência. Foi o 21º incidente com dados do Pix desde 2020.",
    "fonte": "CNJ, nota e comunicado de incidente de 23/07/2025, Banco Central, comunicado de julho de 2025",
    "dataFonte": "23/07/2025"
  },
  {
    "codigo": "BANESE",
    "orgao": "Banco do Estado de Sergipe (Banese)",
    "sistema": "instituição participante do Pix",
    "natureza": "banco",
    "metrica": "chaves",
    "valor": 414000,
    "aproximado": true,
    "ano": 2021,
    "acessoInicio": null,
    "acessoFim": null,
    "periodo": "2021, período exato não publicado no recorte",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [],
    "nota": "Um dos primeiros casos após o lançamento do Pix, com cerca de 414 mil chaves. Campos expostos e período exato não constam das fontes do recorte: não publicado, nunca zero nem lista inventada.",
    "fonte": "Banco Central, histórico de incidentes reunido em março de 2026 (cerca de 47,9 milhões de chaves desde 2020)",
    "dataFonte": "março de 2026"
  },
  {
    "codigo": "ACESSO",
    "orgao": "Acesso Soluções de Pagamento",
    "sistema": "instituição participante do Pix",
    "natureza": "pagamento",
    "metrica": "chaves",
    "valor": 160000,
    "aproximado": true,
    "ano": 2021,
    "acessoInicio": null,
    "acessoFim": null,
    "periodo": "2021, período exato não publicado no recorte",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [],
    "nota": "Cerca de 160 mil chaves em 2021. Campos e período exato não publicados nas fontes do recorte.",
    "fonte": "Banco Central, histórico de incidentes reunido em março de 2026 (cerca de 47,9 milhões de chaves desde 2020)",
    "dataFonte": "março de 2026"
  },
  {
    "codigo": "ABASTECE",
    "orgao": "Abastece Ai Clube Automobilista Payment",
    "sistema": "instituição participante do Pix",
    "natureza": "pagamento",
    "metrica": "chaves",
    "valor": 137000,
    "aproximado": true,
    "ano": 2022,
    "acessoInicio": null,
    "acessoFim": null,
    "periodo": "2022, período exato não publicado no recorte",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [],
    "nota": "Cerca de 137 mil chaves em 2022. Campos e período exato não publicados nas fontes do recorte.",
    "fonte": "Banco Central, histórico de incidentes reunido em março de 2026 (cerca de 47,9 milhões de chaves desde 2020)",
    "dataFonte": "março de 2026"
  },
  {
    "codigo": "99PAY",
    "orgao": "99Pay Instituição de Pagamento",
    "sistema": "instituição participante do Pix",
    "natureza": "pagamento",
    "metrica": "chaves",
    "valor": 39000,
    "aproximado": true,
    "ano": 2024,
    "acessoInicio": null,
    "acessoFim": null,
    "periodo": "2024, período exato não publicado no recorte",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [],
    "nota": "Cerca de 39 mil chaves em 2024. Campos e período exato não publicados nas fontes do recorte.",
    "fonte": "Banco Central, histórico de incidentes reunido em março de 2026 (cerca de 47,9 milhões de chaves desde 2020)",
    "dataFonte": "março de 2026"
  },
  {
    "codigo": "PEFISA",
    "orgao": "Pefisa (financeira da Pernambucanas)",
    "sistema": "instituição participante do Pix",
    "natureza": "pagamento",
    "metrica": "chaves",
    "valor": 28203,
    "aproximado": false,
    "ano": 2025,
    "acessoInicio": "2025-08-30",
    "acessoFim": "2026-02-27",
    "periodo": "30/08/2025 a 27/02/2026",
    "aviso": "2026-03-20",
    "diasAteAviso": 21,
    "campos": [
      "nome",
      "CPF",
      "instituição de relacionamento",
      "agência",
      "número e tipo da conta",
      "data de abertura da conta",
      "data de criação e de posse da chave Pix"
    ],
    "nota": "Exposição de 181 dias, atravessando a temporada de compras, por falhas pontuais. Terceiro incidente de 2026 e 23º desde o lançamento do Pix, segundo a Agencia Brasil.",
    "fonte": "Banco Central, detalhamento do caso Pefisa, aviso de 20/03/2026",
    "dataFonte": "20/03/2026"
  },
  {
    "codigo": "AGIBANK",
    "orgao": "Banco Agibank",
    "sistema": "instituição participante do Pix",
    "natureza": "banco",
    "metrica": "chaves",
    "valor": 5290,
    "aproximado": false,
    "ano": 2025,
    "acessoInicio": "2025-12-26",
    "acessoFim": "2026-01-30",
    "periodo": "26/12/2025 a 30/01/2026",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [
      "nome",
      "CPF parcialmente mascarado",
      "instituição de relacionamento",
      "agência",
      "número e tipo da conta"
    ],
    "nota": "5.290 chaves sob responsabilidade do Agibank, por falhas pontuais nos sistemas da instituição segundo o Banco Central.",
    "fonte": "Banco Central, comunicado de fevereiro de 2026",
    "dataFonte": "fevereiro de 2026"
  },
  {
    "codigo": "TESOURO",
    "orgao": "Secretaria do Tesouro Nacional",
    "sistema": "base de consultas analíticas internas",
    "natureza": "executivo",
    "metrica": "chaves",
    "valor": 4000,
    "aproximado": true,
    "ano": 2026,
    "acessoInicio": null,
    "acessoFim": null,
    "periodo": "identificado em 04/11/2026, início não publicado",
    "aviso": "2026-11-12",
    "diasAteAviso": null,
    "campos": [
      "chave Pix do destinatário",
      "dados de pagamentos do Governo Federal"
    ],
    "nota": "Cerca de 4 mil chaves de beneficiários de pagamentos federais numa base analítica interna. Sem impacto financeiro e sem sistema estruturante atingido, segundo o Tesouro. Comúnicado a ANPD e ao CTIR Gov.",
    "fonte": "Secretaria do Tesouro Nacional, comunicado de 13/11/2026 (art. 48 da LGPD)",
    "dataFonte": "13/11/2026"
  },
  {
    "codigo": "BANPARA",
    "orgao": "Banco do Estado do Pará (Banpará)",
    "sistema": "instituição participante do Pix",
    "natureza": "banco",
    "metrica": "chaves",
    "valor": 3020,
    "aproximado": false,
    "ano": 2024,
    "acessoInicio": "2024-03-20",
    "acessoFim": "2024-04-13",
    "periodo": "20/03 a 13/04/2024",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [],
    "nota": "3.020 chaves expostas com acessos entre 20 de março e 13 de abril de 2024. Causa e campos não constam da apuração do recorte.",
    "fonte": "Banco Central, comunicado de 2024 reunido na apuração de 16/12/2026",
    "dataFonte": "2024"
  },
  {
    "codigo": "PC-MA",
    "orgao": "Polícia Civil do Maranhão",
    "sistema": "consulta de dados ligados a chaves Pix por órgão público",
    "natureza": "seguranca-publica",
    "metrica": "chaves",
    "valor": 828,
    "aproximado": false,
    "ano": 2026,
    "acessoInicio": "2026-04-23",
    "acessoFim": "2026-04-30",
    "periodo": "23 a 30/04/2026",
    "aviso": null,
    "diasAteAviso": null,
    "campos": [],
    "nota": "828 chaves no registro do Banco Central compilado em 10/11/2026. Campos e data do aviso não publicados nas fontes do recorte.",
    "fonte": "Registro do Banco Central compilado pela CyberX em 10/11/2026",
    "dataFonte": "10/11/2026"
  },
  {
    "codigo": "MP-GO",
    "orgao": "Ministério Público de Goiás",
    "sistema": "sistema de consulta de chaves Pix (bcbsearch)",
    "natureza": "ministerio-publico",
    "metrica": "chaves",
    "valor": 93,
    "aproximado": false,
    "ano": 2026,
    "acessoInicio": "2026-03-01",
    "acessoFim": "2026-03-01",
    "periodo": "01/03/2026",
    "aviso": "2026-03-17",
    "diasAteAviso": 16,
    "campos": [
      "nome",
      "CPF parcialmente oculto",
      "nome da conta",
      "número da conta"
    ],
    "nota": "Credencial de integrante comprometida pela reutilização da senha institucional em serviço externo. O órgão comúnicou Banco Central, CyberGaeco e ANPD.",
    "fonte": "MP-GO, comunicado de incidente (art. 48 da LGPD), Banco Central, aviso de 17/03/2026",
    "dataFonte": "17/03/2026"
  },
  {
    "codigo": "CNJ",
    "orgao": "Conselho Nacional de Justiça",
    "sistema": "Sisbajud, busca de ativos do Judiciário",
    "natureza": "judiciario",
    "metrica": "pessoas",
    "valor": 11003398,
    "aproximado": false,
    "ano": 2025,
    "acessoInicio": "2025-07-20",
    "acessoFim": "2025-07-21",
    "periodo": "20 e 21/07/2025",
    "aviso": "2025-07-23",
    "diasAteAviso": 2,
    "campos": [
      "nome",
      "chave Pix",
      "nome do banco",
      "agência",
      "número da conta"
    ],
    "nota": "Mesmo incidente do registro em chaves, na grandeza pessoas: 46.893.242 chaves de 11.003.398 pessoas. Somar chaves com pessoas contaria a mesma exposição duas vezes em grandezas diferentes.",
    "fonte": "CNJ, comunicado de incidente de segurança de 23/07/2025 (art. 48 da LGPD)",
    "dataFonte": "23/07/2025"
  },
  {
    "codigo": "MP-PR",
    "orgao": "Ministério Público do Paraná",
    "sistema": "sistema de consulta a bases cadastrais de órgãos públicos",
    "natureza": "ministerio-publico",
    "metrica": "pessoas",
    "valor": 530,
    "aproximado": false,
    "ano": 2026,
    "acessoInicio": "2026-08-03",
    "acessoFim": "2026-08-28",
    "periodo": "03 a 28/08/2026",
    "aviso": "2026-12-16",
    "diasAteAviso": 110,
    "campos": [
      "nome",
      "CPF ou CNPJ",
      "chave Pix (telefone ou e-mail) com tipo, situação e histórico",
      "instituição financeira",
      "agência",
      "número e tipo da conta",
      "data de abertura da conta"
    ],
    "nota": "Pessoa não autorizada usou credenciais legítimas de contas institucionais e consultou em volume muito acima do padrão por 25 dias. Identificado em verificação de rotina e cortado em 28/08/2026. Senha, saldo, extrato e movimentações não foram expostos, segundo o Banco Central, que divulgou por transparência. Sexto incidente de 2026, todos por sistema de terceiro.",
    "fonte": "Banco Central e MPPR, comunicados oficiais de 16/12/2026",
    "dataFonte": "16/12/2026"
  },
  {
    "codigo": "MP-GO",
    "orgao": "Ministério Público de Goiás",
    "sistema": "sistema de consulta de chaves Pix (bcbsearch)",
    "natureza": "ministerio-publico",
    "metrica": "pessoas",
    "valor": 51,
    "aproximado": false,
    "ano": 2026,
    "acessoInicio": "2026-03-01",
    "acessoFim": "2026-03-01",
    "periodo": "01/03/2026",
    "aviso": "2026-03-17",
    "diasAteAviso": 16,
    "campos": [
      "nome",
      "CPF parcialmente oculto",
      "nome da conta",
      "número da conta"
    ],
    "nota": "Mesmo incidente do registro em chaves: 93 chaves ligadas a 51 CPFs. Nenhum CPF de integrante do MP-GO estava na lista consultada, segundo o órgão.",
    "fonte": "MP-GO, comunicado de incidente de março de 2026",
    "dataFonte": "março de 2026"
  },
  {
    "codigo": "NEON",
    "orgao": "Neon Pagamentos",
    "sistema": "instituição participante do Pix",
    "natureza": "pagamento",
    "metrica": "chaves",
    "valor": 471843,
    "aproximado": false,
    "ano": 2026,
    "acessoInicio": "2026-08-01",
    "acessoFim": "2026-11-27",
    "periodo": "01/08 a 27/11/2026",
    "aviso": "2026-12-22",
    "diasAteAviso": 25,
    "campos": [
      "dados cadastrais ligados a chaves Pix"
    ],
    "nota": "Sétimo incidente com chaves Pix em 2026 e 27º desde 2020. Sem senhas nem saldos expostos, segundo o Banco Central. Aviso a quem foi atingido só pelo aplicativo ou internet banking.",
    "fonte": "Banco Central, nota de 22/12/2026, via Agência Brasil e TI Inside",
    "dataFonte": "22/12/2026"
  }
];

export function filtrarCasos({ metrica = 'todas', natureza = 'todas', ano = 'todos', busca = '' } = {}) {
  const termo = busca.trim().toLowerCase();
  return CASOS.filter((caso) =>
    (metrica === 'todas' || caso.metrica === metrica)
    && (natureza === 'todas' || caso.natureza === natureza)
    && (ano === 'todos' || String(caso.ano) === String(ano))
    && (!termo || caso.orgao.toLowerCase().includes(termo) || caso.codigo.toLowerCase().includes(termo)));
}

export function duracaoExposicao(caso) {
  if (!caso.acessoInicio || !caso.acessoFim) return null;
  const inicio = new Date(`${caso.acessoInicio}T00:00:00Z`).getTime();
  const fim = new Date(`${caso.acessoFim}T00:00:00Z`).getTime();
  if (!Number.isFinite(inicio) || !Number.isFinite(fim) || fim < inicio) return null;
  return Math.round((fim - inicio) / 86400000);
}

export function serieAnual(casos = CASOS) {
  const mapa = new Map();
  for (const caso of casos) {
    if (caso.ano == null) continue;
    mapa.set(caso.ano, (mapa.get(caso.ano) ?? 0) + 1);
  }
  return [...mapa.entries()].sort((a, b) => a[0] - b[0])
    .map(([ano, valor]) => ({ rotulo: String(ano), valor }));
}

export function rankingValor(casos = CASOS, metrica = 'chaves') {
  return casos.filter((caso) => caso.metrica === metrica)
    .sort((a, b) => b.valor - a.valor)
    .map((caso) => ({ rotulo: caso.codigo, valor: caso.valor, orgao: caso.orgao }));
}

export function distribuicao(casos, chave) {
  const mapa = new Map();
  for (const caso of casos) mapa.set(caso[chave], (mapa.get(caso[chave]) ?? 0) + 1);
  return [...mapa.entries()].map(([rotulo, valor]) => ({ rotulo, valor }))
    .sort((a, b) => b.valor - a.valor);
}

export function distribuicaoCampos(casos = CASOS) {
  const mapa = new Map();
  for (const caso of casos) {
    for (const campo of caso.campos) {
      const chave = campo.toLowerCase().includes('cpf') ? 'CPF'
        : campo.toLowerCase().includes('nome') ? 'nome'
          : campo.toLowerCase().includes('conta') ? 'conta'
            : campo.toLowerCase().includes('chave') ? 'chave Pix'
              : campo.toLowerCase().includes('agencia') || campo.toLowerCase().includes('agência') ? 'agência'
                : 'outros campos';
      mapa.set(chave, (mapa.get(chave) ?? 0) + 1);
    }
  }
  return [...mapa.entries()].map(([rotulo, valor]) => ({ rotulo, valor }))
    .sort((a, b) => b.valor - a.valor);
}

export function mediana(valores) {
  const ordenados = [...valores].filter((v) => Number.isFinite(v)).sort((a, b) => a - b);
  if (!ordenados.length) return null;
  const meio = Math.floor(ordenados.length / 2);
  return ordenados.length % 2 ? ordenados[meio] : (ordenados[meio - 1] + ordenados[meio]) / 2;
}

export function kpisPainel(casos = CASOS) {
  const maior = rankingValor(casos, 'chaves')[0];
  const diasAviso = casos.map((caso) => caso.diasAteAviso).filter((v) => v != null);
  const duracoes = casos.map(duracaoExposicao).filter((v) => v != null);
  return [
    { valor: '27', rotulo: 'Incidentes desde 2020', contexto: 'Série oficial comunicada pelo Banco Central até o caso Neon, em 22/12/2026.' },
    { valor: '7 em 2026', rotulo: 'Casos só neste ano', contexto: 'O Neon é o setimo de 2026. Frequencia assim e superficie permanente, não azar.' },
    { valor: maior ? maior.valor.toLocaleString('pt-BR') : 'sem dado', rotulo: 'Chaves no maior caso do recorte', contexto: maior ? `${maior.orgao}: concentra a maior parte da série em um único sistema.` : 'Sem caso em chaves no filtro.' },
    { valor: mediana(diasAviso) == null ? 'não publicado' : `${mediana(diasAviso)} dias`, rotulo: 'Mediana do corte ao aviso público', contexto: 'So casos com as duas datas publicadas entram. Não publicado nunca vira zero.' },
    { valor: duracoes.length ? `${Math.max(...duracoes)} dias` : 'não publicado', rotulo: 'Exposição mais longa do recorte', contexto: 'Janela entre início e fim do acesso quando a fonte pública as datas.' },
  ];
}

export function exportarCsvCasos(casos) {
  const escapar = (valor) => {
    const texto = String(valor ?? '');
    const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
    return `"${seguro.replaceAll('"', '""')}"`;
  };
  const linhas = [['codigo', 'orgao', 'natureza', 'metrica', 'valor', 'aproximado', 'ano', 'periodo', 'aviso', 'dias_ate_aviso', 'campos', 'fonte', 'data_fonte'].join(';')];
  for (const caso of casos) {
    linhas.push([caso.codigo, caso.orgao, caso.natureza, caso.metrica, caso.valor,
      caso.aproximado ? 'sim' : 'nao', caso.ano ?? 'não publicado', caso.periodo,
      caso.aviso ?? 'não publicado', caso.diasAteAviso ?? 'não publicado',
      caso.campos.join(' | ') || 'não publicado', caso.fonte, caso.dataFonte]
      .map(escapar).join(';'));
  }
  return linhas.join('\n');
}
