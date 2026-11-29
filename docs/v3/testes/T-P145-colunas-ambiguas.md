# Teste P145: colunas sem pares ambíguos (29/11/2026)

Problema visto na P140 e de novo no teste da P144:
- **Descrição que serve para mais de um:** "Gira em torno de uma estrela" vale para planeta e para asteroide.
- **Itens da esquerda que se sobrepõem:** Magalhães e Elcano, da mesma viagem; "Coroa Portuguesa → Rota pelo sul africano" junto com "Armada de Gama".
- **Tipos misturados sob um nome genérico.**

Com 4 pares sorteados de 6 a 8, um par ambíguo deixa a pessoa sem saber qual ligação é a certa.

**Regra nova** em "colunas" (VERSAO_INSTRUCAO 17, VERSAO_PLANO 14; o pedido de correção diz o mesmo):
- Itens da esquerda do mesmo tipo, sem misturar tipos sob "objeto" ou "fenômeno".
- Cada item da direita usa o traço que só o seu par tem.
- Os itens da esquerda não se sobrepõem (nada do mesmo acontecimento).
- Dois itens parecidos (as luas de Marte) têm à direita o que um tem e o outro não.
- A IA confere cada item da direita com cada item da esquerda antes de responder.

Gemini sem login, 12 cartões só de "colunas" sobre "Sistema Solar: planetas, luas e corpos menores" (o assunto em que a ambiguidade apareceu). Foi colada a seção de colunas idêntica à do app. **ChatGPT: não testado, pediu login.**

| Rodada | Resultado |
|---|---|
| 1ª versão da regra (sem o item dos parecidos e o dos tipos misturados) | Melhorou: a maioria com traço exclusivo. Ficaram 3 problemas: "Fobos → Corpo irregular próximo de Marte" e "Deimos → Menor e mais externa lua marciana" (as duas servem para Deimos); "Ceres → Cinturão principal" e "Vesta → Grande asteroide do cinturão" (as duas servem para Vesta); e cartões com Sol, Ceres, Halley e Éris sob "objeto" |
| Regra final | Nenhum par ambíguo nos 12 cartões. "Fobos → Maior e mais interna lua de Marte", "Deimos → Menor e mais externa"; "Ceres → Único planeta anão no cinturão principal", "Vesta → Segundo maior corpo do cinturão". Os tipos ficaram separados (planetas, luas, regiões, categorias). Erro de conteúdo, não de ambiguidade: um cartão de "satélites galileanos" incluiu Fobos e Tritão |
