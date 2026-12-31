# Incidentes Pix em Dados

Dashboard completo nível hard e análise reproduzível dos incidentes com chaves Pix comunicados publicamente desde 2020: sétimo caso de 2026 e 27º desde 2020 no caso Neon de 22/12/2026, com séries por ano, distribuição de campos expostos, duração de exposição, rankings por instituição, filtros cruzados, drill-down por caso, tabela exportável, metodologia, qualidade e frescor declarados.

**Usar agora:** https://manoelvictord.github.io/incidentes-pix-dados/

## A dor

Cada incidente vira manchete isolada e ninguém sabe se o problema cresce em chaves, duração de exposição ou campos vazados.

O caso Neon, comunicado pelo Banco Central em 22/12/2026 com 471.843 chaves expostas entre 01/08 e 27/11/2026, é o sétimo incidente com chaves Pix em 2026 é o 27º desde 2020 (Banco Central, nota de 22/12/2026, via Agência Brasil e TI Inside).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo Análise de Dados com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- Banco Central, nota de 22/12/2026, via Agência Brasil e TI Inside: exposição de dados cadastrais de 471.843 chaves Pix da Neon entre 01/08 e 27/11/2026, sem senhas nem saldos, sétimo incidente de 2026 e 27º desde 2020 (conferido em 2026-12-22).
- Registro público de incidentes com chaves Pix do Banco Central, reunido neste repositório com fonte e data por caso; campo não publicado pela fonte aparece como não publicado, nunca como zero (conferido em 2026-12-22).
- Banco Central, comunicados de incidentes: o aviso a quem foi atingido chega pelo aplicativo ou internet banking da instituição; a data do aviso público é a do fim da exposição permitem medir a demora quando ambas são publicadas (conferido em 2026-12-22).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://dyjszw0dtk514d7s0kjneu5h7.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
