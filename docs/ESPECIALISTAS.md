# Especialistas: Incidentes Pix em Dados

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **d3/d3 (arsenal, visualização)**
  - Decisão: Visualização sob medida para grandezas que nunca se somam.
  - Evidência: src/extra-ui.js com 5 visões e filtros por métrica, natureza, ano e busca.
- **bruin-data/dac e spiculedata/saiku (A108, dados e BI)**
  - Decisão: Dataset com contrato, fonte e data por registro, tabela ordenável e exportável.
  - Evidência: src/lib/extra.js com 17 casos, fonte e data por caso; exportação CSV com neutralização de fórmula.
- **Zipstack/unstract (A108, dados)**
  - Decisão: Extração reproduzível do recorte público com nota por caso, sem inventar campo não publicado.
  - Evidência: analise/ e drill-down por caso com nota, fonte e data em src/extra-ui.js.
