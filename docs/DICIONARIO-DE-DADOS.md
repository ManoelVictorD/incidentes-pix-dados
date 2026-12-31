# Dicionario de dados: Incidentes Pix em Dados

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| recorte | select | formulario da pessoa | Recorte da análise |
| pergunta | select | formulario da pessoa | Pergunta que você quer responder |
| instituicao | texto | formulario da pessoa | Instituição de interesse (opcional) |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
