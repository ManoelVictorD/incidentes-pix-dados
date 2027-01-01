// Testes antecipatorios do recorte de incidentes Pix: metamorfico
// sobre os filtros e a serie, e proveniencia de cada caso publicado.
import { describe, expect, it } from 'vitest';
import { CASOS, exportarCsvCasos, filtrarCasos, mediana, serieAnual } from '../src/lib/extra.js';

describe('metamorfico: restringir filtro nunca aumenta o recorte', () => {
  it('ano, natureza e busca so reduzem ou mantem o conjunto', () => {
    const todos = filtrarCasos();
    expect(todos.length).toBe(CASOS.length);
    for (const ano of [2020, 2021, 2022, 2023, 2024, 2025, 2026]) {
      expect(filtrarCasos({ ano }).length).toBeLessThanOrEqual(todos.length);
    }
    const so2026 = filtrarCasos({ ano: 2026 });
    expect(filtrarCasos({ ano: 2026, natureza: 'incidente' }).length)
      .toBeLessThanOrEqual(so2026.length);
    expect(filtrarCasos({ busca: 'neon' }).length).toBeLessThanOrEqual(todos.length);
  });

  it('serie anual conserva o total e mediana ignora a ordem', () => {
    const soma = serieAnual().reduce((acc, item) => acc + item.valor, 0);
    expect(soma).toBe(CASOS.filter((caso) => caso.ano != null).length);
    expect(mediana([9, 1, 5, 3])).toBe(mediana([3, 9, 1, 5]));
    expect(mediana([])).toBeNull();
  });
});

describe('proveniencia: nenhum caso sem fonte e data', () => {
  it('todo caso do recorte cita fonte e data da fonte', () => {
    for (const caso of CASOS) {
      expect(caso.fonte, caso.codigo).toBeTruthy();
      expect(caso.dataFonte, caso.codigo).toBeTruthy();
    }
  });

  it('CSV exportado carrega a fonte de cada linha e nao inventa zero', () => {
    const csv = exportarCsvCasos(CASOS);
    const linhas = csv.split('\n');
    expect(linhas.length).toBe(CASOS.length + 1);
    expect(linhas[0]).toContain('fonte');
    expect(csv).toContain('Banco Central');
    expect(csv).not.toContain('undefined');
  });
});
