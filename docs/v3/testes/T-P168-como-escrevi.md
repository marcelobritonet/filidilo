# T-P168 · "Exatamente como escrevi" (`exato-1`) — 08/12/2026

Instrução gerada por `montarInstrucaoExata` (`src/core/ia/exato.ts`). Material: 10 itens com pergunta e resposta, 6 alternativas com gabarito no fim, V/F, lacuna, "km/h", "R$", erros de acento de propósito ("nivel", "rapida", "resistencia"), "Todas as anteriores", título solto e 1 pergunta sem resposta.

## Instrução

| Conferência | Gemini (anônimo) | ChatGPT (chat temporário, conta logada) |
|---|---|---|
| Código `exato-1` | ✅ | ✅ |
| 9 cartões com o tipo certo | ✅ | ✅ |
| Texto igual, sem corrigir os acentos | ✅ | ✅ |
| 6 alternativas, na ordem | ✅ | ✅ |
| Sem variações nem explicação inventada | ✅ | ✅ |
| Pergunta sem resposta em `naoConvertidos` | ✅ | ✅ |
| JSON um cartão por linha | ✅ | ✗ veio numa linha só (o app lê igual) |
| Recusas indevidas na leitura do app | 0 de 9 | 0 de 9 |

## Pedido de correção (`montarCorrecaoExata`)

| Rodada | Gemini | ChatGPT |
|---|---|---|
| 1ª redação | não testada | ✗ pôs a resposta dentro de `frente` (o app recusaria) |
| Com "frente é só a pergunta, nunca com a resposta junto" | ✅ | ✅ |

No Gemini, a rodada de correção usou uma conversa nova com um material de 1 item e a instrução encurtada (a conversa anônima anterior não fica guardada). Os cartões "recusados" do teste estavam certos: a recusa foi simulada.

## No app (localhost, 375×812)

| Fluxo | Resultado |
|---|---|
| Baralho novo e baralho existente | ✅ recusa o que mudou, mostra a pergunta e o motivo, lista o que ficou de fora |
| Correção | ✅ o cartão corrigido entra |
| Gabarito da IA diferente do texto | ✅ vale o do texto |
| Estudo | ✅ 6 alternativas em ordem sorteada; "R$" e "km/h" inteiros; sem "Corrigir com IA" |
| Editar e salvar | ✅ a marca continua |
| Renovar | ✅ não é oferecido |
| Não testado no navegador | alternativas visíveis depois de 2 acertos e lacuna no nível iniciante (cobertos só por código e teste), envio por link |
