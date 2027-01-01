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

## Vereditos por disciplina (correcao da auditoria de 31/12/2026)

Referencia, decisao e evidencia por disciplina, amarrados a arvore
desta passada. N/A somente por superficie inexistente.

| Codigo | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor e aceite em `docs/PRODUTO.md`, caso Neon de 22/12/2026 como fato ancora |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro em `src/lib/regras.js` e `src/lib/extra.js`, interface em `src/ui.js` e `src/extra-ui.js` |
| ESP-03 | UX, UI e design system | PASSA | identidade de dossie em `docs/DESIGN.md`, estados carregando, vazio e erro testados |
| ESP-04 | Front-end | PASSA | DOM so com createElement e textContent, CSP via meta, console silencioso no gate |
| ESP-05 | Back-end e API | N/A | superficie inexistente: pagina estatica sem servidor nem API propria, dado so no aparelho |
| ESP-06 | Dados e BI | PASSA | 17 casos com fonte e data, serie anual, ranking por metrica e CSV exportavel em `src/lib/extra.js` |
| ESP-07 | Mobile e PWA | PASSA | manifesto e service worker em `public/`, alvos de 44px e grade responsiva |
| ESP-08 | Desktop | N/A | superficie inexistente: sem aplicativo desktop empacotado |
| ESP-09 | IoT e embarcados | N/A | superficie inexistente: sem firmware nem hardware |
| ESP-10 | Cloud, DevOps e SRE | PASSA | Pages pelo CI, actions por SHA com lockfile, frescor diario e rollback em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | dado hostil de importacao virando texto em `tests/ui-estados.test.js`, fuzz em `scripts/fuzz.mjs` |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, TruffleHog e Trivy no CI, trava sem innerHTML |
| ESP-13 | Privacidade e LGPD | PASSA | nenhum dado pessoal coletado, conferencias so no armazenamento local, `PRIVACY.md` |
| ESP-14 | QA e testes | PASSA | unidade, UI, estatico, frescor, fuzz, mutacao e antecipatorios em `tests/` |
| ESP-15 | Performance | PASSA | budget medido em `scripts/performance-budget.mjs` e CLS conferido no gate visual |
| ESP-16 | Acessibilidade | PASSA | axe em 3 viewports, foco visivel, cores forcadas em `src/styles.css` |
| ESP-17 | Codigo limpo e higiene | PASSA | lint real, format check, knip e typecheck nos scripts do `package.json` |
| ESP-18 | Documentacao e DX | PASSA | README, THREAT-MODEL com catalogo A57 a A64, matriz de testes e limites honestos |
| ESP-19 | Release e supply chain | PASSA | SBOM e atestacao no workflow de release, Dependabot com cooldown |
| ESP-20 | Observabilidade e incidente | PASSA | runbook especifico, plano em `docs/INCIDENT-RESPONSE.md` e canario A49 plantado |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | governanca do dado com fonte e validade por caso; sem modelo treinado, regra deterministica auditavel |
