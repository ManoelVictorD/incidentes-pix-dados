# Auditoria especializada: Incidentes Pix em Dados

Lentes aplicadas: segurança de aplicação, privacidade e LGPD, acessibilidade, performance, dados e frescor, design e narrativa, operação e rollback. Achado corrigivel entra na mesma passada e e reverificado; nada fica como excecao registrada sem correcao. Evidencia executavel mora em `tests/`, `scripts/` e nos workflows do CI.

## Vereditos por auditor (correcao da auditoria de 31/12/2026)

Conferencia local desta passada, com a suite executada antes do
registro. Cada linha traz o veredito e a evidencia da disciplina.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 design e personalidade | PASSA | dossie em papel osso com carimbo vermelho, paleta propria #f4f1ea e #9b2226 e tokens em `src/styles.css`, diferenciacao registrada em `docs/DESIGN.md` |
| AUD-02 layout visual | PASSA | screenshot desktop, tablet e celular no gate `scripts/visual-regression.mjs`, rubrica de overflow e sobreposicao conferida nas 3 larguras |
| AUD-03 UX e navegacao | PASSA | percurso exercido do formulario ao veredito e ao filtro do painel, estados carregando, vazio e erro em `tests/ui-estados.test.js`, foco visivel e alvos de 44px |
| AUD-04 acessibilidade e performance | PASSA | axe sem violacao critica ou seria em `scripts/axe-check.mjs`, contraste AA nos tokens e budget em `scripts/performance-budget.mjs` |
| AUD-05 front-end e codigo | PASSA | console silencioso em `scripts/console-check.mjs`, sem innerHTML dinamico, lint e typecheck no CI, dado hostil virando texto em `tests/ui-estados.test.js` |
| AUD-08 arsenal aplicado | PASSA | cadeia referencia, decisao e evidencia na secao de arsenal de `docs/ESPECIALISTAS.md`, com d3/d3 aplicado nas 5 visoes de `src/extra-ui.js` |
| AUD-09 revisao cetica | PASSA | refutacao tentada sobre os 17 casos: fonte e data exigidas por caso em `tests/antecipatorios.test.js`, numero nao publicado nunca vira zero no CSV exportado |
