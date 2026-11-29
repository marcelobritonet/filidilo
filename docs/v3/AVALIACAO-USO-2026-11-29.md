# Leitura do uso (PostHog) — 29/11/2026

Pendência P42, terceira leitura, pedida pelo Marcelo fora do calendário. A leitura de 5/12 continua marcada. Consultas SQL (só leitura) no projeto 740606, de 16/11 a 29/11 (UTC), pela API de consulta do PostHog no navegador do agente, com a sessão do Marcelo.

**Filtro:** saíram os aparelhos marcados como teste e também os **2 aparelhos do Marcelo**, identificados porque estão ligados entre si pela sincronização: o Android (`0e050711…`, 14 dias, 700 respostas) e o computador (`0e5393be…`). Os aparelhos da esposa do Marcelo (notebook e Android) **ainda não estão identificados** e continuam nas contas. Os candidatos são os 2 Android que mais respondem depois do Marcelo (`4aaae243…` 301 respostas e `8baf6be5…` 143). Para tirá-los de vez: abrir `?teste=1` em cada aparelho dela.

> **A leitura de 27/11 estava inflada.** Lá, 3 aparelhos davam três quartos das respostas, e um deles era o do Marcelo. Sem os dois aparelhos dele, o uso real é mais ou menos metade do que parecia.

## 1. Números gerais (sem os aparelhos do Marcelo)

| Medida | 16/11 a 29/11 | Só desde 27/11 | Leitura |
|---|---|---|---|
| Aparelhos | 86 | 24 | A entrada continua em picos (22/11: 27 · 25/11: 25 · 28/11: 22) |
| Estudaram (responderam algum cartão) | **23 de 86 (27%)** | 6 de 24 | Três quartos nunca respondem |
| Voltaram em outro dia | 17 | 1 | — |
| **Estudaram em mais de um dia** | **5** | 0 | É o número que mais importa, e é muito baixo |
| Respostas | 785 | 64 | 444 vêm de 2 aparelhos (podem ser os da esposa) |
| Sessões iniciadas / concluídas | 65 / 34 | 8 / 1 | — |
| Aparelhos com o app instalado | **0** | 0 | Os 2 instalados da leitura anterior eram do Marcelo |

## 2. Por plataforma (última plataforma de cada aparelho)

| Plataforma | Aparelhos | Estudaram | Voltaram | Respostas |
|---|---|---|---|---|
| Android | 22 | 10 | 5 | 641 |
| iPhone | 13 | 3 | 4 | 69 |
| Computador | 13 | 3 | 4 | 22 |
| Sem plataforma (versões antigas) | 38 | 7 | 4 | 53 |

O computador traz gente (13 aparelhos), mas quase não se estuda nele: 22 respostas no total.

## 3. De onde vem o aparelho novo (`primeira_abertura`, desde a v3.24)

| Origem | Aparelhos | Estudaram | Voltaram | Salvaram baralho recebido | Criaram baralho |
|---|---|---|---|---|---|
| Link | 29 | 12 | 3 | 13 | 1 |
| Direto (digitou ou recebeu o endereço) | 7 | **0** | 1 | — | 0 |
| Convite | 2 | 0 | 0 | — | 0 |
| Imagem | 1 | 0 | 0 | — | 0 |

**Quem chega sem baralho não estuda.** Dos 7 que chegaram direto, nenhum respondeu um cartão nem criou baralho. Dos 48 aparelhos que mandaram `app_estado`, **38 só têm o baralho de fábrica e nunca responderam**. A P146 (outra sessão) já trata disso.

## 4. Conferências da leitura anterior

| # | O que conferir | Resultado | Situação |
|---|---|---|---|
| U1 | Baralho recebido perdido (folha nova da v3.35.0, de 27/11) | Desde 27/11 às 18h: **14 aparelhos abriram um link válido, 9 salvaram, 1 só adiou ("Agora não") e 4 saíram sem salvar**. Antes eram 11 de 26 sem salvar (42%), agora 4 de 14 (29%). 2 aparelhos voltaram pelo lembrete (`recebido_retomado`) | Melhorou. Base pequena |
| U2 | Link vencido na chegada | **Nenhum link vencido desde 26/11.** Os 14 vencidos eram de 25 e 26/11, abertos nas versões 3.29 a 3.33. **Depois (P152, decisão do Marcelo):** o worker passou a dar 30 dias também a quem não pede validade, e o aviso de link vencido num aparelho sem baralho leva ao campo de assunto | Resolvido: não precisa mexer no worker |
| U6 | Modo de estudo (`sessao_fim`) | Acertos: 31 sessões, mediana de 110 s e 11 respostas, 21 bateram a meta. Livre: 1 sessão | Quase todo mundo estuda por acertos |
| U7 | Instalação | 0 aparelhos instalados fora os do Marcelo | O convite para instalar não funciona |

## 5. Achados novos

| # | Achado | Números | O que fazer | Pendência |
|---|---|---|---|---|
| U8 | **Ninguém estuda duas vezes.** Só 5 aparelhos responderam cartões em mais de um dia | 5 de 23 que estudaram | Dar um motivo para voltar (cartões para revisar hoje, lembrete, ofensiva visível) | P148 |
| U9 | **O link é a porta, e o que acontece depois decide.** Link: 12 de 29 estudaram. Direto: 0 de 7 | — | Melhorar o caminho de quem recebe o link (do link até o primeiro cartão) e de quem envia | P147 |
| U10 | **Nenhum usuário real instalou o app** | 0 de 84 | Sugerir a instalação na hora certa, depois da primeira sessão concluída | P149 |
| U11 | **O computador traz gente, mas não estuda** | 13 aparelhos, 22 respostas | Fluxo próprio para notebook (tela grande, teclado) | P150 |
| U12 | Horário de estudo (Brasília) | Picos às 9h (171 respostas), 13h a 15h (260) e 17h (95). Quase nada depois das 18h | Bom horário para um lembrete: de manhã | P148 |
