// dados.js - fatos, fontes, campos e validade do Incidentes Pix em Dados.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'incidentes-pix-dados',
  nome: "Incidentes Pix em Dados",
  tipo: "Análise de Dados",
};

export const REGRAS = {
  "neon": {
    "fonte": "Banco Central, nota de 22/12/2026, via Agência Brasil e TI Inside: exposição de dados cadastrais de 471.843 chaves Pix da Neon entre 01/08 e 27/11/2026, sem senhas nem saldos, sétimo incidente de 2026 e 27º desde 2020",
    "dataFonte": "2026-12-22"
  },
  "serie": {
    "fonte": "Registro público de incidentes com chaves Pix do Banco Central, reunido neste repositório com fonte e data por caso; campo não publicado pela fonte aparece como não publicado, nunca como zero",
    "dataFonte": "2026-12-22"
  },
  "aviso": {
    "fonte": "Banco Central, comunicados de incidentes: o aviso a quem foi atingido chega pelo aplicativo ou internet banking da instituição; a data do aviso público é a do fim da exposição permitem medir a demora quando ambas são publicadas",
    "dataFonte": "2026-12-22"
  }
};

export const CAMPOS = [
  {
    "id": "recorte",
    "rotulo": "Recorte da análise",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "pergunta",
    "rotulo": "Pergunta que você quer responder",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "instituicao",
    "rotulo": "Instituição de interesse (opcional)",
    "tipo": "texto",
    "obrigatorio": false
  }
];

export const OPCOES = {
  "recorte": [
    "serie",
    "ano2026",
    "grandes",
    "duracao"
  ],
  "pergunta": [
    "cresce",
    "concentra",
    "campos",
    "aviso"
  ]
};

export const ROTULOS_OPCAO = {
  "recorte": {
    "serie": "Série completa desde 2020",
    "ano2026": "Só 2026, o ano dos sete casos",
    "grandes": "Casos com mais de 100 mil chaves",
    "duracao": "Exposições mais longas"
  },
  "pergunta": {
    "cresce": "O problema está crescendo?",
    "concentra": "Onde a exposição se concentra?",
    "campos": "Quais campos vazam mais?",
    "aviso": "O aviso demora quanto?"
  }
};

export const EXEMPLO = {
  "recorte": "serie",
  "pergunta": "cresce",
  "instituicao": ""
};
