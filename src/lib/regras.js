// regras.js - regras de negócio puras do Incidentes Pix em Dados.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  sinais.push(sinal('grave', 'Sete casos só em 2026', 'O caso Neon de 22/12/2026 é o sétimo incidente com chaves Pix em 2026 é o 27º desde 2020. Frequência assim não é azar: é superfície de ataque permanente sobre dado cadastral.', 'neon'));
  sinais.push(sinal('atencao', 'Exposição longa é o padrão silencioso', 'No caso Neon, a janela de exposição foi de 01/08 a 27/11/2026, quase quatro meses. A série abaixo mede duração por caso quando a fonte pública as datas, e declara não publicado quando não pública.', 'serie'));
  sinais.push(sinal('atencao', 'Campo exposto decide o golpe seguinte', 'Nome, CPF e dados da conta não movem dinheiro sozinhos, mas dão credibilidade ao falso atendente. A distribuição de campos do painel mostra o que vaza com mais frequência.', 'aviso'));
  sinais.push(sinal('ok', 'Série reproduzível, não manchete', 'Cada caso do painel carrega instituição, chaves, janela, campos, fonte e data. Quem discorda de um número pode conferir a fonte e reproduzir a conta.', 'serie'));
  const veredito = entrada.recorte === 'ano2026' ? 'ano-dos-sete' : entrada.recorte === 'grandes' ? 'grandes-casos' : entrada.recorte === 'duracao' ? 'exposicoes-longas' : 'serie-completa';
  const rotulo = veredito === 'ano-dos-sete' ? '2026: O ANO DOS SETE CASOS' : veredito === 'grandes-casos' ? 'GRANDES CASOS CONCENTRAM O DANO' : veredito === 'exposicoes-longas' ? 'EXPOSIÇÃO LONGA É O RISCO' : 'SÉRIE COMPLETA DESDE 2020';
  return finalizar(veredito, rotulo, sinais, {
    listaConferencia: ['Recorte declarado antes de qualquer soma', 'Grandezas nunca somadas entre si: chaves, pessoas e cadastros são medidas diferentes', 'Campo não publicado aparece como não publicado', 'Fonte e data em cada caso da tabela', 'Exportação com a mesma tabela que a tela mostra'],
    textoPronto: `Incidentes com chaves Pix: 27 casos comunicados desde 2020, sete só em 2026. O caso Neon expôs dados de 471.843 chaves entre 01/08 e 27/11/2026. Série completa, com fonte e data por caso, no painel deste repositório.`,
    roteiro: ['Explore o painel abaixo: filtre por ano, natureza e situação do aviso e clique num caso para o detalhe.', 'Compare a série anual com a distribuição de campos expostos.', 'Exporte a tabela filtrada e reproduza a conta a partir das fontes.', 'Leia a metodologia antes de citar qualquer total.'],
    alertas: ['Totais contam casos comunicados, não chaves únicas: a mesma pessoa pode aparecer em mais de um incidente.', 'Campo, data ou aviso não publicado pela fonte aparece como não publicado, nunca como zero inventado.'],
  });

}
