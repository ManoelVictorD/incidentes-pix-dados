import { describe, expect, it } from 'vitest';
import { CASOS, distribuicao, distribuicaoCampos, duracaoExposicao,
  exportarCsvCasos, filtrarCasos, kpisPainel, mediana, rankingValor,
  serieAnual } from '../src/lib/extra.js';

describe('dashboard de incidentes Pix', () => {
  it('recorte com Neon como setimo caso de 2026', () => {
    const neon = CASOS.find((c) => c.codigo === 'NEON');
    expect(neon.valor).toBe(471843);
    expect(neon.nota).toContain('27');
    expect(filtrarCasos({ ano: '2026' }).length).toBeGreaterThan(3);
    expect(filtrarCasos({ busca: 'neon' })).toHaveLength(1);
    expect(filtrarCasos({ busca: 'zzz' })).toEqual([]);
  });
  it('grandezas separadas no ranking e na distribuição', () => {
    expect(rankingValor(CASOS, 'chaves')[0].rotulo).toBe('CNJ');
    expect(rankingValor(CASOS, 'pessoas')[0].valor).toBe(11003398);
    const grandezas = distribuicao(CASOS, 'metrica');
    expect(grandezas.reduce((s, i) => s + i.valor, 0)).toBe(CASOS.length);
  });
  it('duração, série anual, campos e mediana', () => {
    const neon = CASOS.find((c) => c.codigo === 'NEON');
    expect(duracaoExposicao(neon)).toBe(118);
    expect(duracaoExposicao({ acessoInicio: null, acessoFim: null })).toBeNull();
    expect(serieAnual().length).toBeGreaterThan(3);
    expect(distribuicaoCampos()[0].valor).toBeGreaterThan(2);
    expect(mediana([1, 3, 2])).toBe(2);
    expect(mediana([1, 3])).toBe(2);
    expect(mediana([])).toBeNull();
    expect(kpisPainel()).toHaveLength(5);
  });
  it('csv com não publicado e formula neutralizada', () => {
    const csv = exportarCsvCasos(CASOS);
    expect(csv).toContain('NEON');
    expect(csv).toContain('não publicado');
    const hostil = exportarCsvCasos([{ codigo: '=cmd', orgao: 'x', natureza: 'y', metrica: 'chaves',
      valor: 1, aproximado: false, ano: 2026, periodo: 'p', aviso: null, diasAteAviso: null,
      campos: [], fonte: 'f', dataFonte: 'd' }]);
    expect(hostil).toContain("'=cmd");
  });
});
