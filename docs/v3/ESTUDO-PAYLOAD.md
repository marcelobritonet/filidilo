# Estudo: resposta da IA minificada e modelos mais baratos (P163)

Data: 04/12/2026. Só estudo: nada mudou no app nem nas instruções.

**Pergunta:** dá para encolher o JSON que a IA devolve (chaves curtas, listas como texto, sem recuo) a ponto de caber mais cartões por resposta e baratear o uso de modelos menores?

**Resposta curta:** dá, e o grosso do ganho vem do que é mais simples. Tirar o recuo (espaços e quebras de linha) economiza **27%** dos tokens; somando mais três mudanças de baixo risco chega a **36%** (de ~315 para ~203 tokens por cartão nos exemplos). Chaves de 1 letra e listas `"a|b|c"`, que parecem as maiores, rendem só **+5 pontos**, porque o tokenizador já trata a maioria dos nomes de campo e o `","` como 1 token cada, e esse ganho vem com mais risco. O resto do peso (~60%) é conteúdo, a maior parte variação (outrasFrentes, variantes, 13 opções).

## Como foi medido

| Item | Como |
|---|---|
| Tokenizador | `o200k_base` (GPT-4o/GPT-5, pacote `gpt-tokenizer`) e `cl100k_base` (modelos mais antigos/abertos), contando de verdade, não por estimativa. O Gemini usa outro tokenizador; o `o200k` serve de aproximação (os dois ficaram a menos de 8% um do outro em todas as formas). |
| Amostras | (1) os 5 cartões de exemplo da instrução atual (`EXEMPLOS`, `src/core/ia/instrucao.ts`), um de cada tipo, no formato de hoje, com variações; (2) uma resposta real do Gemini (`docs/v3/testes/gemini-extremo-derivadas.json`, 15 cartões, formato antigo sem variações, muito LaTeX). Sem cartão de "lacunas" nos exemplos; estimado pelo da resposta do Gemini. |
| Formas | Cada alavanca aplicada sobre o JSON sem recuo, e as combinações V1, V2 e V3. Script descartável, fora do repositório. |

## Resultado por alavanca

Economia em tokens `o200k`, contra a forma atual (recuo de 1 espaço, como o exemplo da instrução). Recuo de 2 espaços (o que o ChatGPT costuma usar) custa o mesmo que o de 1.

| # | Alavanca | Exemplos atuais (5) | Resposta do Gemini (15) | Ganho além do A1 | Risco |
|---|---|---|---|---|---|
| A1 | JSON sem recuo | **27%** | 16% | — | Baixo |
| A2 | `fonte` uma vez no topo (no cartão só `pagina`, quando há arquivo) | 31% | 21% | +4 a +5 | Baixo |
| A3 | `pares` como duplas `[["Força","newton (N)"]]` | 29% | 16% | +2 (−50% no "colunas") | Baixo |
| A4 | Sem `id` de cartão e ids de tema curtos (`t1`) | 29% | 20% | +2 a +4 | Baixo; a correção hoje cita o id da IA (passaria a citar a posição) |
| A5 | Chaves abreviadas legíveis (`outrasFrentes`→`outras`, `explicacao`→`expl`) | 30% | 18% | +2 a +3 | Médio |
| A5b | Chaves de 1 letra (`{"f":…,"o":…}`) | 32% | 20% | +4 a +5 | Alto |
| A8 | Listas como texto `"a\|b\|c"` | 27% | 16% | **+0** | Alto |
| A9 | Tipo como código (`"A"` no lugar de `"associacao"`) | 27% | 16% | +0 a +0,5 | Médio |
| V1 | A1 + A2 + A3 + A4 | **36%** | **24%** | +8 a +9 | Baixo |
| V2 | V1 + A5 + A8 | 39% | 26% | +10 | Médio |
| V3 | V1 + A5b + A8 + A9 | 41% | 27% | +11 a +14 | Alto |

### Por tipo de cartão (tokens `o200k`)

| Tipo | Hoje | V1 | V3 | Onde está o peso |
|---|---|---|---|---|
| conceito | 162 | 115 | 105 | outrasFrentes 40, verso 25, fonte 16 |
| vf | 247 | 176 | 163 | variantes 112 |
| associacao | 345 | 264 | 247 | opcoes 119 (13 opções), outrasFrentes 54 |
| calculo | 492 | 327 | 298 | etapas 193, parametros 63 |
| colunas | 271 | 134 | 121 | pares 98 (metade era `"esquerda"`/`"direita"`) |

### Por que chave curta e separador rendem pouco

| Achado | Números |
|---|---|
| Nome de campo já é barato | `"frente":` = 4 tokens; `"f":` = 3. Só os longos caem mais: `"outrasFrentes":` 6 → 3, `"explicacao":` 5 → 2. As aspas e os dois-pontos custam quase tanto quanto o nome. |
| Separador não economiza | `","` entre itens de lista = 1 token; `\|` = 1 token. Trocar `["a","b","c"]` por `"a\|b\|c"` não muda o total. `" ¦ "` custa 3. |
| O recuo é o maior desperdício | Cada quebra de linha com espaços vira token. Num cartão de cálculo (muito aninhado), o recuo sozinho é ~30% dos tokens. |
| `\|` colide com o conteúdo | Aparece em 12 de 137 textos da resposta do Gemini (9%): valor absoluto em LaTeX (`$f(x) = \|x\|$`). A `/` aparece em 11 (frações e os sinônimos das lacunas, que já usam `/`). `;;` e `¦` não aparecem, mas `;;` não economiza nada e `¦` custa mais. |
| A instrução ensina o recuo | O exemplo dentro da instrução vai com recuo (`JSON.stringify(EXEMPLOS, null, 1)`): 1.639 tokens; sem recuo, 1.186. A IA copia o estilo do exemplo. A instrução inteira (tema, 20 cartões) tem ~5.900 tokens. |

## Como os modelos lidam com estrutura minificada

| Ponto | O que se sabe | Consequência para o Filidilo |
|---|---|---|
| Nome do campo guia o conteúdo | O modelo gera o valor olhando o nome: `"explicacao"` lembra a regra "falsa precisa de explicação"; `"x"` não lembra nada. Não achei estudo que compare chave curta × descritiva; os que existem comparam formatos (JSON, YAML, CSV) e mostram que formato compacto vai bem em dado plano e pior em dado aninhado, e que exigir estrutura rígida já piora o raciocínio em modelos abertos. | Chave de 1 letra arrisca justamente as regras de conteúdo que mais custaram acertar (P138, P142, P144, P161). Modelo barato sofre mais com isso. Só com teste A/B nas IAs. |
| Lista dentro de string | O modelo conta e indexa itens de uma lista JSON melhor do que dentro de um texto; `correta` (índice) fica mais sujeito a erro. | Sem ganho de tokens, só risco: descartar A8. |
| Saída estruturada com schema (API) | Gemini, OpenAI e Anthropic aceitam um schema e garantem o formato. Com schema, chave curta perde o risco de formato, mas não o de conteúdo. Um relato da Microsoft mostra que o modo JSON não mudou o total de tokens. | Só vale se o app chamar a API direto (hoje a pessoa cola a instrução no chat). |
| Raciocínio cobrado como saída | Modelos baratos com "pensamento" (Flash, GPT mini/nano) cobram os tokens de raciocínio como saída. A instrução pede várias revisões ("Antes de responder, revise cada cartão…"). | Numa API, o raciocínio pode pesar mais que o JSON; minificar o JSON não mexe nele. Medir à parte se um dia houver API. |

## Quantos cartões cabem e quanto custa

Média ponderada pela proporção da mistura "sem contas" (35% alternativas, 25% V/F, 15% lacunas, 10% colunas, 15% conceito): **~253 tokens por cartão hoje, ~181 em V1, ~168 em V3**.

| Saída disponível | Hoje | V1 | V3 |
|---|---|---|---|
| 8 mil tokens | ~31 cartões | ~44 | ~47 |
| 16 mil tokens | ~63 | ~88 | ~95 |
| 64 mil tokens (teto da API do Gemini 3.1 Flash-Lite e do Claude Haiku 4.5) | ~250 | ~350 | ~380 |

O chat grátis não publica o teto de saída e corta antes da API; os 8 mil e 16 mil são ilustrativos. O limite de 30 por resposta da instrução de hoje é compatível com ~8 mil tokens.

Custo só da saída visível para **100 cartões** (sem raciocínio, sem a instrução de entrada):

| Modelo (preço de saída por 1 milhão de tokens) | Hoje (25,3 mil tokens) | V1 (18,1 mil) |
|---|---|---|
| Gemini 3.1 Flash-Lite (US$ 1,50) | US$ 0,038 | US$ 0,027 |
| GPT-5.4 nano (US$ 1,25) | US$ 0,032 | US$ 0,023 |
| Gemini 3.5 Flash-Lite (US$ 2,50) | US$ 0,063 | US$ 0,045 |
| GPT-5.4 mini (US$ 4,50) | US$ 0,114 | US$ 0,081 |
| Claude Haiku 4.5 (US$ 5,00) | US$ 0,127 | US$ 0,091 |

A instrução de entrada (~5.900 tokens por pedido) custa de US$ 0,001 a US$ 0,006 nesses modelos. Preços de agregadores e páginas das empresas em dez/2026; conferir na página oficial antes de usar.

## Conclusão de viabilidade

| Pergunta | Resposta |
|---|---|
| Vale minificar? | Sim, até o V1: **~28% menos tokens por cartão** na mistura real (36% nos exemplos), ~40% mais cartões por resposta, risco baixo. |
| Vale chave de 1 letra e lista com separador (as ideias do pedido)? | Não por ora: somam só +3 a +5 pontos sobre o V1, a lista com `\|` não economiza nada e colide com LaTeX, e a chave sem sentido arrisca a qualidade justamente nos modelos baratos. |
| A mudança mais barata | Mandar o exemplo da instrução sem recuo (um cartão por linha) e pedir "JSON sem recuo, um cartão por linha". Sozinha dá os 27% e ainda tira ~450 tokens da instrução. |
| O maior peso | As variações (outrasFrentes, variantes, 13 opções), ~60% do cartão. Cortar variação economiza mais que qualquer minificação, mas mexe no motivo de elas existirem (não decorar a tela, P138/P144). |
| Modelos baratos | Para quem cola no chat, o ganho é caber mais cartões por resposta. Para o app chamar a API direto, o custo já é baixo (centavos por 100 cartões) e o raciocínio do modelo pode pesar mais que o JSON. |

## Teste do A1 nas IAs (04/12)

Detalhes em `docs/v3/testes/T-P163-sem-recuo.md`.

| IA | Resultado |
|---|---|
| Gemini (anônimo, 2 rodadas por versão) | Seguiu o pedido nas duas rodadas: zero recuo, JSON válido, código `criar-20`, tipos exatos, nenhum cartão com erro no app. **−16% de tokens por cartão** (261 → 218), mesmo com 6% mais conteúdo no A1 (mais opções e variantes); com o mesmo conteúdo seriam ~21%. Conteúdo: sem diferença clara; os problemas mais comuns (colunas com 4 pares ou tipos misturados) aparecem nas duas versões. A 1ª resposta do A1 teve dois deslizes (V/F começando em inglês, enunciado extra que pedia outra resposta) que a 2ª não repetiu. |
| ChatGPT (chat temporário, 2 rodadas por versão) | Seguiu o pedido (tudo numa linha só), JSON lido pelo app, código e tipos certos. **−20% de tokens por cartão** (255 → 205), com 5% mais conteúdo. 1 cartão recusado pelo app em cada resposta do A1 (colunas com ano repetido; lacuna com respostas a mais), 0 nas atuais; o app devolve esses na correção. Em 1 das 2 respostas do A1 a interface não montou o bloco de código (JSON como texto comum); o app leu mesmo assim. Sem login, o ChatGPT pediu para entrar e não respondeu. |
| A1b, "um cartão por linha" reforçado (2 rodadas por IA) | Gemini 207 e ChatGPT 196 tokens por cartão (**−21% e −23%**); 3 de 4 respostas com um cartão por linha e as 4 dentro do bloco de código; conteúdo no mesmo nível. É o texto a usar se o A1 for para o app. |

## O que fica para decidir (Marcelo)

| # | Decisão | Opções | Recomendação |
|---|---|---|---|
| D1 | Levar a minificação para o app? | Não; só A1 (exemplo e pedido sem recuo); V1 inteiro | Começar por A1: só instrução, sem mudar a leitura, e testar nas duas IAs |
| D2 | Chaves de 1 letra e listas com separador | Descartar; testar A/B nas IAs | Descartar (ganho pequeno, risco de qualidade) |
| D3 | Estudar menos variação por cartão | Não; medir em teste (ex.: 3 outrasFrentes, 8 a 10 opções) | Só se o teto por resposta virar problema real |
| D4 | Subir o limite de 30 cartões por resposta | Manter; subir depois do A1, medindo onde cada IA corta | Medir antes de subir |

## Fontes

- [Preços da API Gemini (morphllm)](https://www.morphllm.com/gemini-api-pricing), [Gemini 3.1 Flash-Lite (costperprompt)](https://costperprompt.com/models/google-gemini-3-1-flash-lite), [Gemini 3.5 Flash-Lite (pricepertoken)](https://pricepertoken.com/pricing-page/model/google-gemini-3.5-flash-lite)
- [Gemini 3.1 Flash-Lite, teto de saída (Google Cloud)](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/gemini/3-1-flash-lite)
- [GPT-5.4 mini e nano (OpenAI)](https://openai.com/index/introducing-gpt-5-4-mini-and-nano/)
- [Claude Haiku 4.5 (Anthropic)](https://platform.claude.com/docs/en/models/haiku-4-5/overview)
- [Formatos de prompt para dados estruturados (W&M)](https://www.cs.wm.edu/~dcschmidt/PDF/Optimizing_Prompt_Styles_for_Structured_Data_Generation_in_LLM.pdf), [Estrutura de saída e raciocínio (arXiv 2604.03616)](https://arxiv.org/pdf/2604.03616), [Eficiência de tokens com saída estruturada (Microsoft)](https://medium.com/data-science-at-microsoft/token-efficiency-with-structured-output-from-language-models-be2e51d3d9d5)
