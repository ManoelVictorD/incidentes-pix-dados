# Operacao do Incidentes Pix em Dados

Painel estatico que organiza os 17 casos do recorte de incidentes com
chaves Pix, com o caso Neon de 22/12/2026 como fato mais recente. Nao
ha servidor nem banco: operar e manter a serie fiel as notas do Banco
Central e nunca transformar numero nao publicado em zero.

## Subida de uma versao nova

Caso novo entra primeiro em `src/lib/extra.js`, na lista CASOS, com
codigo, orgao, metrica, campos expostos, fonte nomeada e data da
fonte. Depois rode `npm test` e `npm run build` na raiz do repo e so
entao publique pela branch main, que dispara o CI e o Deploy Pages.
Confira a pagina publicada como visitante: o KPI de casos de 2026, o
drill-down do caso novo e o filtro por ano precisam refletir a nota
oficial, nao a manchete.

## Saude da serie e do frescor

Os sinais de saude sao tres: `npm run check:frescor` verde, com a
validade das regras ate 31/03/2027; a serie anual somando os 17 casos
do recorte, conferida em `tests/antecipatorios.test.js`; e o workflow
diario de frescor sem falha. Nota nova do Banco Central sem caso
correspondente em CASOS e sintoma operacional mesmo com tudo verde,
porque o painel passa a contar uma historia atrasada.

## Diagnostico quando um numero nao bate

Compare primeiro a metrica: chaves expostas e pessoas atingidas nunca
se somam, e `rankingValor` em `src/lib/extra.js` separa as duas.
Divergencia de duracao se confere em `duracaoExposicao`, que devolve
nulo sem as duas datas publicadas. Erro de importacao de conferencias
salvas aparece no estado de erro da lista de salvos e o arquivo
recusado nao apaga o que ja estava no aparelho. Causa raiz registrada
no CHANGELOG antes de qualquer republicacao.

## Rollback da publicacao

Se a versao nova quebrar o painel ou publicar numero errado,
republique o commit anterior conhecido bom pelo workflow de Pages,
sem reescrever historico. Em seguida rode `npm test`, confira o KPI
do maior caso e o filtro de 2026 na pagina ao vivo e registre o
motivo do retorno. Caso retirado por erro de fonte so volta com a
nota oficial reconferida, fonte e data novas na linha do caso.

## Escalacao e contatos

Divergencia com a nota oficial vai para issue no repositorio citando
a nota do Banco Central e a data. Falha de seguranca, como XSS por
importacao ou vazamento do armazenamento local, segue o relato
privado do SECURITY.md e o plano em `docs/INCIDENT-RESPONSE.md`.
Alerta do canario A49 vira incidente na hora: preserve o alerta, nao
acesse a URL e trate como copia nao autorizada ate prova contraria. O
mantenedor e o dono do repositorio e decide a republicacao.
