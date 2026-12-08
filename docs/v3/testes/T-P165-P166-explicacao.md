# T-P165/P166 · 30 cartões, explicação de duas frases e JSON sem recuo

Data: 08/12/2026. Instruções `criar-21`, `formatar-21` e `plano-18`, geradas pelas funções do app e conferidas por SHA-1 no navegador antes de enviar. Uma conversa nova por pedido. Respostas em `docs/v3/testes/T-P165-P166/`.

| Pedido | Conteúdo |
|---|---|
| criar | "Revolução Francesa, ensino médio", 30 cartões, só teoria |
| plano | "Quero entender a fotossíntese para a prova do 9º ano", nível iniciante (15 cartões) |
| formatar | 6 perguntas próprias sobre a Primeira República (2 abertas curtas, 1 V/F, 1 de alternativas sem gabarito, 1 aberta, 1 lacuna) |

## Gemini (sem login): três versões da regra da explicação

| Rodada | Regra da explicação | Palavras por explicação (mediana): criar / criar / plano | Tokens por cartão: criar / criar / plano | Cartões com erro no app | O que se viu |
|---|---|---|---|---|---|
| 1 | "1 ou 2 frases, no máximo 30 palavras: o porquê ou a confusão mais comum" | 20 / 24 / 17 | 243 / 216 / 179 | 0 / 3 / 0 | Fórmula repetida ("Não confunda com…", 12 vezes numa resposta), com confusões que ninguém faz. Os 3 erros são de lacunas (várias `____` para uma resposta só) |
| 2 | Sem inventar confusão; explicação em todo cartão, menos colunas e cálculo | 16 / 16 / 14 | 187 / 202 / 167 | 0 / 1 / 0 | A fórmula sumiu, mas o texto voltou ao tamanho de antes e muitas só repetiam a resposta. O erro foi um tipo inventado ("diretorio-legado") |
| **3 (no código)** | "Duas frases, de 20 a 30 palavras": a 1ª diz o porquê, a 2ª acrescenta causa, consequência, exemplo ou origem do nome; com exemplo fraco e bom | **27 / 25 / 24** | 223 / 219 / 187 | **0 / 0 / 0** | Explicações que ensinam. 2 de 67 passaram de 30 palavras (máximo 31) |

| Conferência da versão final | Resultado |
|---|---|
| 30 cartões numa resposta só | Sim, nas 2 (6.600 tokens), sem dividir em blocos |
| Tipos pedidos (11/8/4/3/4 e 5/4/2/2/2) | Exatos |
| JSON sem recuo, um cartão por linha | Sim, nas 4 respostas |
| Código devolvido | Certo nas 4 |
| Tokens por cartão em relação à `criar-20` (261) | 221, **−15%**, já com a explicação maior (a comparação é de 30 cartões com 20) |
| Formatar (6 perguntas próprias) | 6 de 6 convertidas, palavras da pessoa mantidas, explicação curta como antes |

### Revisão do conteúdo da versão final

| Resposta | Problemas | Gravidade |
|---|---|---|
| criar, 1ª | Abertas c27 a c30 com resposta em frase, difíceis de conferir ("Qual mudança política a Revolução promoveu…") | Leve |
| criar, 2ª | Colunas c26 com Marat duas vezes ("Marat" e "Jean-Paul Marat"); lacuna c20 "a ____" com resposta "censos" (não concorda, e cabem outras); c1 diz que o Terceiro Estado pagava "sozinho" | Médio (colunas com duas respostas possíveis) |
| plano | c5 pergunta "De onde vem a água" e a certa é "Pelas raízes no solo" | Leve |
| formatar | Explicação da c4 só repete a resposta | Leve |

São deslizes de tipos já vistos em outros testes; nenhum vem do formato ou da explicação.

## ChatGPT (chat temporário, logado)

Versão final da regra, conferida na tela como "Chat temporário" antes de cada envio. O chat temporário avisa que "pode usar memória, plugins e instruções personalizadas" da conta. As tentativas anteriores sem login não valeram: numa a mensagem foi com duas instruções, na outra o ChatGPT trocou a resposta por um pedido de login.

| Resposta | Cartões | Tokens por cartão | Palavras por explicação (mediana / máximo) | Com erro no app | Código | Tipos | Um cartão por linha, no bloco |
|---|---|---|---|---|---|---|---|
| criar, 1ª | 30 | 240 | 24 / 29 | 1 (colunas com "1789" duas vezes) | certo | exatos | sim |
| criar, 2ª | 30 | 196 | 23 / 27 | 0 | certo | exatos | sim |
| plano | 15 | 220 | 24 / 26 | 0 | certo | exatos | sim |
| formatar | 6 | 107 | curta, como antes | 0 | certo | — | sim |

Média do criar: 218 tokens por cartão, **−15%** em relação à `criar-20` (255), já com a explicação maior (antes, mediana de 17 palavras). Nenhuma explicação com a fórmula "Não confunda…".

### Revisão do conteúdo

| Resposta | Problemas | Gravidade |
|---|---|---|
| criar, 1ª | a7 entrega a resposta ("Qual Constituição, aprovada em 1791…" → "Constituição de 1791"); variantes do v8 falam de outros fatos (Waterloo, Bloqueio Continental) | Médio |
| criar, 2ª | Lacuna c21 sem sentido: "Juramento do ____ de Jogo" → "Pelo"; c4 tem um enunciado extra que pede a guerra, e a resposta é o país; abertas c28 a c30 amplas | **Grave** (c21 ensina errado) |
| plano | c5 "De onde vem a água…?" → "Água": a resposta não responde à pergunta; fase clara e ciclo de Calvin num plano de iniciante que pede para evitar detalhes | **Grave** (c5) |
| formatar | Nenhum | — |

O app não pega os dois graves: o formato está certo e o erro é de conteúdo. As explicações desses cartões estão corretas. Uma rodada assim não diz se a nova instrução mudou a frequência desses erros; enunciado que pede outra resposta já tinha aparecido nos testes da P163.

## Tela (localhost)

| Conferência | Resultado |
|---|---|
| Explicação de 24 a 26 palavras, 375×812 | Cabe no painel, quase sempre sem rolar |
| Explicação de 30 palavras, 360×640 | O texto rola; o botão Continuar fica sempre visível |
| Criar com IA → Assunto | Sem o seletor de quantidade; a dica diz "Ela cria 30 cartões." |
| Colar a resposta de 30 cartões | "30 cartões prontos", nenhum erro |

Não conferido: celular de verdade.
