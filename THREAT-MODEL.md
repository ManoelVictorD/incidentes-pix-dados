# Modelo de ameacas: Incidentes Pix em Dados

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: Análise de Dados.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://dyjszw0dtk514d7s0kjneu5h7.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Cobertura por catalogo de ameacas (A57 a A64)

Matriz viva deste produto estatico de dados publicos, revisada em
31/12/2026. Cobertura absoluta nao e declarada: cada linha nomeia o
controle real ou a superficie inexistente.

| Item | Leitura neste repositorio | Evidencia |
|---|---|---|
| A57 catalogo autoritativo | Ameacas da tabela acima cruzadas com o catalogo da baseline: XSS, link forjado, dado local, frescor, framing e supply chain | Esta secao e a tabela de ameacas |
| A58 ASVS por risco | Nivel 1 do ASVS para pagina estatica sem conta: validacao de entrada, codificacao de saida e CSP | `src/lib/validators.js`, `tests/static.test.js` |
| A59 LLM, agente e MCP | N/A por superficie inexistente: nao ha modelo, agente nem ferramenta MCP neste produto, so regras deterministicas | `src/lib/regras.js` e `src/lib/extra.js` |
| A60 KEV e inventario diario | Dependencias vigiadas por Dependabot, npm audit e Trivy no CI; alerta novo entra na fila da mesma passada | Workflows do CI e `package-lock.json` |
| A61 SLSA e proveniencia | Release com SBOM e atestacao do GitHub; actions fixadas por SHA com lockfile | `.github/workflows/release.yml`, `actions.lock` |
| A62 superficies cloud, IoT, mobile e desktop | So web estatica e PWA instalavel; sem nuvem propria, sem hardware, sem aplicativo desktop | `public/manifest.webmanifest`, `public/sw.js` |
| A63 humano e social | Aviso ao atingido so pelo aplicativo do banco e declarado na tela; a ferramenta nao pede senha, CPF nem cartao | `docs/PRODUTO.md`, nota do caso Neon em `src/lib/extra.js` |
| A64 deteccao e resposta exercitada | Canario A49 plantado, plano de incidente e runbook de operacao com rollback da publicacao | `docs/INCIDENT-RESPONSE.md`, `docs/RUNBOOK.md` |
