# Teste P144: forma da certa com a construção das erradas (29/11/2026)

Problema visto na P138/P142: a forma da resposta certa às vezes tinha outra construção que as erradas, e quem não sabia achava a certa pelo jeito da frase. Exemplos: "Subir a…" entre erradas no gerúndio, "O cavalo" e "Cavalo (C)" entre nomes sem artigo, "N" entre "joule (J)".

| Peça | O quê |
|---|---|
| Instrução (VERSAO_INSTRUCAO 16, VERSAO_PLANO 13) | Na regra de "associacao": as 3 formas da certa têm a mesma construção das erradas (classe de palavra, tempo verbal, começo, artigo, parênteses). Se não houver outra forma assim, "outrasFormas" fica vazio. Os exemplos que contradiziam a regra mudaram: c3 da física, com formas no mesmo tempo verbal das erradas, e o xadrez do plano, sem "outrasFormas". O pedido de correção (`corrigir.ts`) diz o mesmo |
| App (`destoaDasErradas` em `multipla.ts`) | Três traços: começa com artigo, começa com gerúndio, tem parênteses. Uma outra forma que destoa de todas as erradas sai do cartão (vale em todo fluxo). A certa principal que destoa, num cartão com 5 erradas ou mais, volta no pedido de correção (`ERRO_CONSTRUCAO`, só na criação com IA, no Aprender e na renovação). Questão de prova (até 4 erradas) fica como veio |

Gemini sem login, um pedido de "criar com IA", tema "Grandes Navegações (como cada navegador chegou ao destino)", 15 cartões, teoria. Assunto escolhido porque costuma dar respostas com verbo. Colei as seções de tipos, variações, "não entregue" e "uma resposta" idênticas às do app, sem a seção de cálculo. **ChatGPT: não testado, pediu login.**

| Conferência | Resultado |
|---|---|
| Tipos | 5 alternativas, 4 V/F, 2 lacunas, 2 colunas, 2 abertas, como pedido |
| Construção nas 5 de alternativas | Em todas, a certa, as 2 formas e as 6 erradas começam com verbo no presente ("Afasta-se…", "Contorna…", "Ruma…"). Nenhuma forma com artigo ou parênteses entre opções sem eles |
| Tamanho | Uma certa ficou mais longa que as erradas (Cabral, "Aproveita os ventos alísios para contornar o anticiclone atlântico"). Uma das formas dela é maior que as erradas e sai pela regra que já existia; a certa principal continua mais longa |
| Colunas | Os 2 cartões de colunas vieram ambíguos (Magalhães e Elcano na mesma viagem; "Coroa Portuguesa → Rota pelo sul africano" junto com "Armada de Gama"). Isso fica para a P145 |
