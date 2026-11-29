# Teste P151: colunas só com itens do grupo que o comando cita (29/11/2026)

Erro visto no teste da P145: um cartão "Ligue cada satélite galileano ao seu traço" trazia Fobos e Tritão. Os galileanos são só 4, e o formato pedia de 6 a 8 pares, então a IA completou com luas de fora do grupo.

**Regras novas** em "colunas" (VERSAO_INSTRUCAO 18, VERSAO_PLANO 15; o pedido de correção diz o mesmo):
- O formato aceita 4 ou 5 pares quando o grupo do comando só tem isso.
- Todo item da esquerda pertence ao grupo que o comando cita, sem completar com itens de fora.
- Grupo com menos de 4 itens (as 2 luas de Marte) não vira "colunas".
- Dois itens da direita que descrevem a mesma coisa com outras palavras contam como repetidos (duas luas do mesmo planeta num cartão que liga lua e planeta).

Gemini sem login, até 10 cartões de "colunas" sobre "Luas do Sistema Solar: as galileanas de Júpiter, as duas de Marte, as principais de Saturno e de Netuno". O assunto foi escolhido porque tem grupos de 4 e de 2. A seção de colunas foi colada idêntica à do app. **ChatGPT: não testado, pediu login.**

| Rodada | Resultado |
|---|---|
| Só a regra do grupo | Galileanos certos (4 pares). Problema: Marte (2 luas) completado com "Stickney" e "Período de Fobos" |
| + grupo com menos de 4 não vira colunas | Marte ficou de fora; "lua de Júpiter" com Amalteia e Himália (correto, comando mais amplo). Problemas: um cartão lua → planeta com Titã e Encélado ligados ao mesmo planeta em palavras diferentes, e Europa ligada ao planeta errado |
| + itens da direita iguais contam como repetidos | Sem o cartão lua → planeta, mas "satélite galileano" de novo com Amalteia, Tebe e Himália: a IA ainda queria 6 pares |
| + o formato aceita 4 ou 5 pares (regra final) | Galileanos com só os 4, Saturno com 6, Netuno com 4, Marte fora. Nenhum item fora do grupo e nenhum par ambíguo |
