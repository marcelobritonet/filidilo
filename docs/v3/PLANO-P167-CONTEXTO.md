# P167 · Contexto para a evolução das perguntas

Plano de 08/12/2026, para o Marcelo aprovar. Nada foi feito no app. Decisão já tomada: reforçar onde a pessoa erra **e** aprofundar onde ela domina, por tema.

## O que muda no pedido

| Parte | Hoje | Proposta |
|---|---|---|
| Nível | Um só para o baralho, ajustado pelas últimas 40 notas | Continua, como base |
| Situação de cada tema | Não vai | Cada tema ganha uma marca: **reforçar**, **aprofundar**, **seguir** ou **novo** |
| Cartões difíceis | Não vão | Até 10 cartões que ela mais erra, com a pergunta e a resposta certa, para a IA atacar a mesma dúvida por outro ângulo |
| "Já cobertos" | 5 palavras da pergunta; passando de 3.000 caracteres, saem os cartões mais antigos | Corte dividido entre os temas, para nenhum sumir, e a resposta curta junto ("maior planeta → Júpiter") |

## Como o app decide a marca de cada tema

Usa as últimas 20 respostas do tema, com a mesma régua que já ajusta o nível (`desempenho.ts`).

| Marca | Regra | O que a IA recebe |
|---|---|---|
| Reforçar | 8 respostas ou mais e menos de 60% de acerto | Voltar à base, um passo por cartão, partindo dos cartões difíceis |
| Aprofundar | 8 respostas ou mais, 85% ou mais de acerto e metade "fácil" | Não repetir o básico: aplicar, comparar, ligar com outro tema |
| Seguir | O resto, com 8 respostas ou mais | Mesmo nível, assuntos ainda não cobertos |
| Novo | Menos de 8 respostas | Começar pelo essencial do tema |

## Exemplo do trecho na instrução

```
## Como a pessoa está indo
- Cloroplasto e clorofila: REFORÇAR (acertou 9 de 20).
- Ingredientes e produtos: APROFUNDAR (acertou 18 de 20).
- Importância na natureza: NOVO.
Ela mais erra:
- "Onde fica a clorofila dentro das células?" → Nos cloroplastos
Ataque a mesma dúvida por outro caminho; não repita a pergunta.
```

## Entregas

| Ordem | Entrega | Testes |
|---|---|---|
| 1 | "Já cobertos" melhor (corte por tema e resposta junto) | Automáticos, com um baralho de 200 cartões |
| 2 | Marca por tema e cartões difíceis, em Criar com IA e em "Mesma conversa" | Automáticos e nas duas IAs, com três históricos: só erra, só acerta, misto |
| 3 | Tela: uma linha em Criar com IA dizendo o que vai no pedido | Localhost, depois o Marcelo |

## Para decidir

| # | Decisão | Opções | Recomendação |
|---|---|---|---|
| C1 | Divisão dos 30 cartões quando há temas a reforçar e a aprofundar | Metade para reforçar; partes iguais; a IA decide | Metade para reforçar, o resto entre aprofundar, seguir e novo |
| C2 | Mostrar à pessoa o que vai no pedido | Sim, uma linha com opção de desligar; não | Sim: o desempenho dela vai para uma IA de fora, e ela precisa saber |
| C3 | Cartões arquivados | Só não repetir (como hoje); tratar como "não quero isso" | Só não repetir: quem arquiva pode já saber o assunto |
| C4 | Editados, reportados e favoritos | Entram agora; ficam para depois | Depois: são poucos, e o texto do reporte é pessoal |
