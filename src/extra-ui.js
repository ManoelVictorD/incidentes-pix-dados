// extra-ui.js - dashboard completo nível hard (sem innerHTML).
// Multiplas visões com narrativa, KPIs com contexto, filtros cruzados,
// drill-down, séries, comparativos, rankings, distribuição, tabela
// ordenavel e exportavel, metodologia, estados vazio e erro tratados.
import { el } from './ui.js';
import { CASOS, distribuicao, distribuicaoCampos, duracaoExposicao, exportarCsvCasos, filtrarCasos, kpisPainel, rankingValor, serieAnual } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;

  const estadoFiltro = { metrica: 'todas', natureza: 'todas', ano: 'todos', busca: '' };
  const titulo = el(doc, 'h3', 'subtitulo', 'Dashboard da série: 27 incidentes desde 2020, 7 só em 2026');
  const narrativa = el(doc, 'p', null,
    'Leitura em cinco visões: visão geral com KPIs e contexto, séries e comparativos, rankings e distribuição de campos, tabela detalhada com drill-down por caso e metodologia. Filtros por métrica, natureza, ano e busca cruzam todas as visões. Grandezas nunca se somam e campo não publicado nunca vira zero.');

  const filtros = el(doc, 'div', 'filtros');
  const mkSelect = (id, rotulo, opcoes) => {
    const campo = el(doc, 'div', 'campo');
    const label = el(doc, 'label', null, rotulo);
    label.htmlFor = id;
    const select = doc.createElement('select');
    select.id = id;
    for (const [valor, texto] of opcoes) {
      const opcao = doc.createElement('option');
      opcao.value = valor; opcao.textContent = texto;
      select.append(opcao);
    }
    campo.append(label, select);
    return { campo, select };
  };
  const naturezas = [...new Set(CASOS.map((c) => c.natureza))].sort();
  const anos = [...new Set(CASOS.map((c) => c.ano).filter(Boolean))].sort();
  const fMetrica = mkSelect('filtro-metrica', 'Métrica (grandeza)', [['todas', 'Todas as grandezas'], ['chaves', 'Chaves'], ['pessoas', 'Pessoas'], ['cadastros', 'Cadastros e identificadores']]);
  const fNatureza = mkSelect('filtro-natureza', 'Natureza do órgão', [['todas', 'Todas'], ...naturezas.map((n) => [n, n])]);
  const fAno = mkSelect('filtro-ano', 'Ano do acesso ou aviso', [['todos', 'Todos'], ...anos.map((a) => [String(a), String(a)])]);
  const campoBusca = el(doc, 'div', 'campo');
  const labelBusca = el(doc, 'label', null, 'Buscar órgão ou código');
  labelBusca.htmlFor = 'filtro-busca';
  const busca = doc.createElement('input');
  busca.id = 'filtro-busca'; busca.type = 'search'; busca.placeholder = 'Ex.: Neon ou CNJ';
  campoBusca.append(labelBusca, busca);
  filtros.append(fMetrica.campo, fNatureza.campo, fAno.campo, campoBusca);

  const kpis = el(doc, 'div', 'kpis');
  const abasEl = el(doc, 'div', 'abas');
  abasEl.setAttribute('role', 'tablist');
  const visoes = ['Visão geral', 'Series e comparativos', 'Rankings e distribuição', 'Tabela e detalhe', 'Metodologia'];
  const paineis = new Map();
  const botoesAba = new Map();
  for (const nome of visoes) {
    const botao = el(doc, 'button', 'botao aba', nome);
    botao.type = 'button';
    botao.setAttribute('role', 'tab');
    botao.setAttribute('aria-selected', nome === visoes[0] ? 'true' : 'false');
    botao.addEventListener('click', () => {
      for (const [n, painel] of paineis) painel.hidden = n !== nome;
      for (const [n, b] of botoesAba) b.setAttribute('aria-selected', n === nome ? 'true' : 'false');
    });
    botoesAba.set(nome, botao);
    abasEl.append(botao);
    const painel = el(doc, 'section', 'visao');
    painel.hidden = nome !== visoes[0];
    paineis.set(nome, painel);
  }

  const barras = (itens, formato = (v) => v.toLocaleString('pt-BR')) => {
    const grafico = el(doc, 'div', 'grafico');
    const maximo = Math.max(1, ...itens.map((i) => i.valor));
    for (const item of itens) {
      const linha = el(doc, 'div', 'barra-linha');
      linha.append(el(doc, 'span', 'barra-rotulo', item.rotulo));
      const trilho = el(doc, 'span', 'barra-trilho');
      const barra = el(doc, 'span', 'barra-valor');
      barra.style.width = `${Math.max(2, (item.valor / maximo) * 100)}%`;
      trilho.append(barra);
      linha.append(trilho, el(doc, 'span', 'barra-numero', formato(item.valor)));
      grafico.append(linha);
    }
    if (!itens.length) grafico.append(el(doc, 'p', 'vazio', 'Nenhum registro neste filtro. Ajuste a segmentacao para voltar a ver a série.'));
    return grafico;
  };

  const detalhe = el(doc, 'div', 'detalhe');
  detalhe.append(el(doc, 'p', null, 'Clique num caso da tabela para o drill-down com campos, nota, fonte e data.'));
  let ordemTabela = { chave: 'valor', crescente: false };

  const renderizar = () => {
    const filtrados = filtrarCasos(estadoFiltro);
    kpis.replaceChildren(...kpisPainel(filtrados).map((kpi) => {
      const cartao = el(doc, 'article', 'kpi');
      cartao.append(el(doc, 'p', 'kpi-valor', kpi.valor));
      cartao.append(el(doc, 'p', 'kpi-rotulo', kpi.rotulo));
      cartao.append(el(doc, 'p', 'kpi-contexto', kpi.contexto));
      return cartao;
    }));
    paineis.get('Visão geral').replaceChildren(
      el(doc, 'h4', 'subtitulo', 'Registros do recorte por ano'),
      barras(serieAnual(filtrados)),
      el(doc, 'p', null, 'A série oficial completa tem 27 incidentes desde 2020 e 7 só em 2026 (Banco Central, 22/12/2026). O gráfico conta os 17 registros com fonte reunidos neste recorte, declarados como recorte, não como total oficial.'),
      el(doc, 'h4', 'subtitulo', 'Registros por natureza do órgão'),
      barras(distribuicao(filtrados, 'natureza')),
    );
    const duracoes = filtrados.map((caso) => ({ rotulo: caso.codigo, valor: duracaoExposicao(caso) }))
      .filter((item) => item.valor != null).sort((a, b) => b.valor - a.valor);
    const avisos = filtrados.filter((caso) => caso.diasAteAviso != null)
      .map((caso) => ({ rotulo: caso.codigo, valor: caso.diasAteAviso }))
      .sort((a, b) => b.valor - a.valor);
    paineis.get('Series e comparativos').replaceChildren(
      el(doc, 'h4', 'subtitulo', 'Duração da exposição em dias (só datas publicadas)'),
      barras(duracoes, (v) => `${v} dias`),
      el(doc, 'h4', 'subtitulo', 'Dias do corte do acesso ao aviso público'),
      barras(avisos, (v) => `${v} dias`),
      el(doc, 'p', null, 'Comparativo honesto: caso sem data publicada fica fora do gráfico e aparece como não publicado na tabela, nunca como zero.'),
    );
    paineis.get('Rankings e distribuição').replaceChildren(
      el(doc, 'h4', 'subtitulo', 'Ranking por chaves expostas no recorte'),
      barras(rankingValor(filtrados, 'chaves').slice(0, 8)),
      el(doc, 'h4', 'subtitulo', 'Distribuição de campos expostos (mencoes no recorte)'),
      barras(distribuicaoCampos(filtrados)),
      el(doc, 'h4', 'subtitulo', 'Registros por grandeza'),
      barras(distribuicao(filtrados, 'metrica')),
      el(doc, 'p', null, 'Chaves, pessoas e cadastros nunca se somam: o mesmo incidente pode aparecer em duas grandezas sem contar duas vezes.'),
    );
    const ordenados = [...filtrados].sort((a, b) => {
      const va = a[ordemTabela.chave]; const vb = b[ordemTabela.chave];
      const comparacao = typeof va === 'number' && typeof vb === 'number'
        ? va - vb : String(va ?? '').localeCompare(String(vb ?? ''));
      return ordemTabela.crescente ? comparacao : -comparacao;
    });
    const tabela = doc.createElement('table');
    const cabecalho = doc.createElement('tr');
    for (const [chave, rotulo] of [['codigo', 'Codigo'], ['orgao', 'Orgao'], ['natureza', 'Natureza'], ['metrica', 'Grandeza'], ['valor', 'Valor'], ['ano', 'Ano'], ['periodo', 'Periodo'], ['diasAteAviso', 'Dias até o aviso']]) {
      const th = doc.createElement('th');
      const botao = el(doc, 'button', null, rotulo);
      botao.type = 'button';
      botao.addEventListener('click', () => {
        if (ordemTabela.chave === chave) ordemTabela.crescente = !ordemTabela.crescente;
        else ordemTabela = { chave, crescente: true };
        renderizar();
      });
      th.append(botao);
      cabecalho.append(th);
    }
    tabela.append(cabecalho);
    for (const caso of ordenados) {
      const linha = doc.createElement('tr');
      const celulaCodigo = doc.createElement('td');
      const botaoCaso = el(doc, 'button', 'botao', caso.codigo);
      botaoCaso.type = 'button';
      botaoCaso.addEventListener('click', () => {
        detalhe.replaceChildren(
          el(doc, 'h4', 'subtitulo', `${caso.orgao} (${caso.codigo})`),
          el(doc, 'p', null, `${caso.valor.toLocaleString('pt-BR')} ${caso.metrica}${caso.aproximado ? ' (aproximado)' : ''}, período ${caso.periodo}, aviso ${caso.aviso ?? 'nao publicado'}.`),
          el(doc, 'p', null, `Campos: ${caso.campos.join(', ') || 'nao publicado pela fonte'}.`),
          el(doc, 'p', null, caso.nota),
          el(doc, 'p', null, `Fonte: ${caso.fonte} (${caso.dataFonte}).`),
        );
      });
      celulaCodigo.append(botaoCaso);
      linha.append(celulaCodigo);
      for (const valor of [caso.orgao, caso.natureza, caso.metrica,
        `${caso.aproximado ? 'cerca de ' : ''}${caso.valor.toLocaleString('pt-BR')}`,
        caso.ano ?? 'não publicado', caso.periodo, caso.diasAteAviso ?? 'não publicado']) {
        linha.append(el(doc, 'td', null, String(valor)));
      }
      tabela.append(linha);
    }
    const rolagem = el(doc, 'div', 'tabela-rolagem');
    rolagem.append(tabela);
    const exportar = el(doc, 'button', 'botao', 'Exportar tabela filtrada em CSV');
    exportar.type = 'button';
    exportar.addEventListener('click', () => {
      const blob = new Blob([exportarCsvCasos(ordenados)], { type: 'text/csv' });
      const link = doc.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'incidentes-pix-dados.csv';
      link.click();
      URL.revokeObjectURL(link.href);
    });
    paineis.get('Tabela e detalhe').replaceChildren(
      el(doc, 'p', null, ordenados.length ? `${ordenados.length} registro(s). Clique no cabeçalho para ordenar e no código para o detalhe.` : 'Nenhum registro neste filtro. Limpe a busca ou mude a segmentacao.'),
      rolagem, exportar, detalhe,
    );
    paineis.get('Metodologia').replaceChildren(
      el(doc, 'h4', 'subtitulo', 'Metodologia, qualidade e frescor'),
      el(doc, 'p', null, 'Recorte de 17 registros com fonte e data por caso, reunidos em 22/12/2026, dentro da série oficial de 27 incidentes desde 2020 e 7 em 2026 (Banco Central, nota de 22/12/2026). O recorte não é o registro integral: ele declara o que reune é o que falta.'),
      el(doc, 'p', null, 'Qualidade declarada: grandezas separadas, aproximado marcado, campo não publicado como não publicado, duração e demora só com datas publicadas. Totais contam casos, não chaves unicas. Frescor válido até 31/03/2027, com teste que reprova vencido.'),
      el(doc, 'p', null, 'Reproducao: exporte o CSV filtrado e confira cada linha na fonte citada. Notebook e consultas reproduziveis estao na pasta análise deste repositorio.'),
    );
  };
  fMetrica.select.addEventListener('change', () => { estadoFiltro.metrica = fMetrica.select.value; renderizar(); });
  fNatureza.select.addEventListener('change', () => { estadoFiltro.natureza = fNatureza.select.value; renderizar(); });
  fAno.select.addEventListener('change', () => { estadoFiltro.ano = fAno.select.value; renderizar(); });
  busca.addEventListener('input', () => { estadoFiltro.busca = busca.value; renderizar(); });
  renderizar();
  container.replaceChildren(titulo, narrativa, kpis, filtros, abasEl, ...paineis.values());

}
