# T-P163 · JSON sem recuo (alavanca A1 do estudo)

Data: 04/12/2026. Estudo `docs/v3/ESTUDO-PAYLOAD.md`. Nada mudou no app: as duas instruções foram geradas por `montarInstrucao` e conferidas byte a byte (SHA-1) antes de colar.

## O que foi comparado

| Versão | Instrução |
|---|---|
| Atual | `montarInstrucao` de hoje (`criar-20`), tema "Revolução Francesa, ensino médio", 20 cartões, mistura "teoria". O exemplo vai com recuo. |
| A1 | A mesma instrução com duas mudanças: o exemplo vai compacto (um cartão por linha) e a Entrega ganha a linha "JSON compacto, sem recuo: nada de espaços de alinhamento; cada cartão inteiro numa linha só, como no exemplo." A instrução fica 943 caracteres menor. |

Duas conversas novas por versão. Respostas salvas em `docs/v3/testes/T-P163/`. Tokens contados com o tokenizador `o200k` (aproxima o do Gemini).

## Gemini (anônimo, sem login)

| Resposta | Caracteres | Tokens | Tokens por cartão | Linhas com recuo | Cartões lidos | Com erro no app | Código | Tipos (7/5/3/2/3 pedidos) |
|---|---|---|---|---|---|---|---|---|
| Atual, 1ª | 19.656 | 5.126 | 256 | 487 de 490 | 20 | 0 | criar-20 | exatos |
| Atual, 2ª | 20.135 | 5.292 | 265 | 494 de 497 | 20 | 0 | criar-20 | exatos |
| A1, 1ª | 17.161 | 4.424 | 221 | 0 (tudo em 1 linha) | 20 | 0 | criar-20 | exatos |
| A1, 2ª | 16.576 | 4.270 | 214 | 0 (um cartão por linha) | 20 | 0 | criar-20 | exatos |

| Medida | Atual (média) | A1 (média) | Diferença |
|---|---|---|---|
| Tokens por cartão | 261 | 218 | **−16%** |
| Conteúdo (mesmo JSON sem recuo) | 3.993 tokens | 4.240 tokens | A1 trouxe **6% mais conteúdo** |
| Peso do recuo na resposta | 21% | 0% | — |
| Opções por cartão de alternativas | 7,3 | 10,1 | — |
| Variantes por V/F | 3,0 | 4,0 | — |

Com o mesmo conteúdo, a economia seria de ~21% (o peso do recuo nas respostas atuais). Medida contra a resposta real, ficou em 16% porque o Gemini caprichou mais nas variações com o A1 (mais opções e variantes). Com duas rodadas não dá para dizer se foi o formato ou o acaso.

### Revisão do conteúdo, cartão a cartão

| Resposta | Problemas | Gravidade |
|---|---|---|
| Atual, 1ª | Colunas com 4 pares (a regra pede de 6 a 8); lacuna "enfraqueceu o ____" aceita mais de uma palavra ("absolutismo", "Antigo Regime") | Leve |
| Atual, 2ª | Colunas mistura "Monarquia absolutista" com os três estados (itens da esquerda de tipos diferentes); colunas com 4 pares | Leve |
| A1, 1ª | V/F c12 começa em inglês ("A Civil Constitution of the Clergy…"); um enunciado extra do c3 pergunta a causa ("O que levou… ao juramento do Jogo da Pela?") e a resposta é a consequência; lacuna "os ____ votavam por ordem" aceita várias palavras; erro de digitação "Insureição" numa errada; colunas com 4 pares | Médio (inglês e enunciado que pede outra resposta) |
| A1, 2ª | Colunas mistura "Burguesia" e "Campesinato" com "Primeiro/Segundo Estado" (tipos diferentes na esquerda); lacuna c15 longa | Leve |

Os problemas de colunas (4 pares, tipos misturados) aparecem nas duas versões: não vêm do formato. A primeira resposta do A1 teve os dois deslizes mais sérios (trecho em inglês e enunciado extra que pede outra resposta); a segunda saiu limpa desses dois. Com duas rodadas, não dá para atribuir isso ao formato.

## ChatGPT (chat temporário)

1ª tentativa, sem login: o ChatGPT não respondeu e mostrou "Entre para criar e baixar arquivos de graça". Depois o painel ficou com login, e o teste rodou no **chat temporário** (o modo anônimo, sem histórico), conferido na tela antes de cada envio, uma conversa nova por pedido.

| Resposta | Caracteres | Tokens | Tokens por cartão | Linhas com recuo | Cartões lidos | Com erro no app | Código | Tipos | Bloco de código |
|---|---|---|---|---|---|---|---|---|---|
| Atual, 1ª | 19.633 | 4.937 | 247 | 517 de 519 | 20 | 0 | criar-20 | exatos | sim |
| Atual, 2ª | 21.307 | 5.240 | 262 | 536 de 538 | 20 | 0 | criar-20 | exatos | sim |
| A1, 1ª | 16.488 | 4.074 | 204 | 0 (1 linha) | 20 | 1 | criar-20 | exatos | **não**: o JSON saiu como texto comum, com "```json" à mostra e um bloco vazio depois |
| A1, 2ª | 16.503 | 4.096 | 205 | 0 (1 linha) | 20 | 1 | criar-20 | exatos | sim |

| Medida | Atual (média) | A1 (média) | Diferença |
|---|---|---|---|
| Tokens por cartão | 255 | 205 | **−20%** |
| Conteúdo (mesmo JSON sem recuo) | 3.800 tokens | 3.980 tokens | A1 trouxe 5% mais conteúdo |
| Peso do recuo na resposta | 24% | 0% | — |
| Opções por cartão de alternativas | 7,4 | 9,1 | — |

O ChatGPT não fez "um cartão por linha": pôs tudo numa linha só. Na 1ª resposta do A1, a interface não montou o bloco de código. O app leu o texto copiado do mesmo jeito (os 20 cartões), mas some o botão "Copiar código" e a resposta fica difícil de ler na tela.

### Revisão do conteúdo, cartão a cartão

| Resposta | Problemas | Gravidade |
|---|---|---|
| Atual, 1ª | c1 dá "Absolutismo monárquico" como nome do sistema anterior a 1789 (o esperado é "Antigo Regime"); lacuna c15 "liberdade, igualdade jurídica e ____ política" aceita mais de uma resposta | Leve |
| Atual, 2ª | Lacunas fáceis demais ("os ____ Gerais", "o antigo monarca ____ foi executado"); conceito c19 com enunciado rebuscado para "República" | Leve |
| A1, 1ª | **Recusado pelo app:** colunas c16 liga acontecimentos a anos, com "1789" duas vezes (o app devolve para correção); lacuna "coroado imperador da ____" (França) é óbvia | Leve (o app pega o pior) |
| A1, 2ª | **Recusado pelo app:** lacuna c13 com 2 lacunas e 3 respostas; conceitos c18 a c20 com resposta comprida (13 a 17 palavras) | Leve (o app pega o pior) |

Os dois cartões recusados no A1 são erros de conteúdo que o app já devolve no pedido de correção; nas respostas atuais não houve nenhum. Com duas rodadas, não dá para dizer que vem do formato.

## Rodada A1b: "um cartão por linha" reforçado

Para evitar o JSON numa linha só (que no ChatGPT saiu uma vez fora do bloco de código), a linha da Entrega mudou para: "JSON compacto, sem recuo: nada de espaços de alinhamento. Quebre a linha depois de cada cartão: cada cartão inteiro numa linha própria, como no exemplo. Nunca ponha todos os cartões numa linha só." Mesmo pedido, 2 conversas novas por IA (Gemini anônimo; ChatGPT em chat temporário).

| Resposta | Tokens | Tokens por cartão | Linhas | Um cartão por linha? | Bloco de código | Com erro no app |
|---|---|---|---|---|---|---|
| Gemini, 1ª | 4.345 | 217 | 24 | sim | sim | 0 |
| Gemini, 2ª | 3.930 | 197 | 24 | sim | sim | 0 |
| ChatGPT, 1ª | 3.757 | 188 | 22 | sim | sim | 0 |
| ChatGPT, 2ª | 4.079 | 204 | 1 | **não** (tudo numa linha) | sim | 2 (lacunas com o sinônimo como 2ª resposta, em vez de "/") |

| Versão | Gemini (tokens por cartão) | ChatGPT (tokens por cartão) | Um cartão por linha | Fora do bloco de código |
|---|---|---|---|---|
| Atual | 261 | 255 | — | 0 de 4 |
| A1 | 218 (−16%) | 205 (−20%) | 1 de 4 | 1 de 4 |
| A1b | 207 (−21%) | 196 (−23%) | 3 de 4 | 0 de 4 |

Conteúdo da A1b, cartão a cartão: no mesmo nível das outras. Gemini sem deslizes sérios (uma errada em francês, "Journée des Dupes"). ChatGPT com os mesmos pontos fracos de sempre, nas três versões: perguntas abertas com resposta longa ("O que foi a Revolução Francesa?", 18 palavras) e lacunas fáceis ("14 de julho de ____"). Os 2 cartões recusados são de formato de lacuna (sinônimo numa resposta separada), e o app os devolve na correção.

## Conclusão

| Pergunta | Resposta |
|---|---|
| As IAs seguem o pedido de JSON sem recuo? | Sim, as duas, nas 4 rodadas: zero recuo, JSON que o app lê, código `criar-20`, tipos exatos. |
| Quanto economiza? | A1: **16% no Gemini e 20% no ChatGPT** dos tokens por cartão na resposta real, mesmo com 5% a 6% mais conteúdo (21% e 24% com o mesmo conteúdo). A1b: 21% e 23%. |
| Piora o conteúdo? | Sem sinal claro. Gemini: um V/F em inglês e um enunciado extra errado na 1ª resposta do A1, que a 2ª não repetiu. ChatGPT: 1 cartão recusado pelo app em cada resposta do A1 (0 nas atuais), de tipos que já aparecem em outros testes. Precisa de mais rodadas para afirmar. |
| Efeito colateral | No ChatGPT, JSON numa linha só pode sair fora do bloco de código (1 de 2 respostas do A1). Com o pedido reforçado (A1b), 3 de 4 respostas vieram um cartão por linha e as 4 dentro do bloco. |
| Recomendação | Se for para o app, usar o texto da A1b. |
