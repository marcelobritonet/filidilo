# Estudo: modo simples para quem começa (P156)

Em estudo desde 30/11/2026. Nada implementado: são argumentos para o debate e as decisões que faltam.

## Contexto

O Filidilo nasceu com a premissa de uma interface enxuta ("Calma para estudar", "um botão de ação por tela", no design system). Hoje são cerca de 40 features em 14 telas e várias janelas. A ideia do Marcelo: quem é novo começa com o básico, e o resto aparece com o uso (talvez depois de algumas sessões completas), seja por um aviso que liga tudo de uma vez, seja aos poucos. A hipótese: uma tela inicial mais simples incentiva a estudar, em vez de mostrar tudo de uma vez.

Este documento junta os argumentos para o debate.

## 1. O que os dados dizem (leitura de 29/11, sem os aparelhos do Marcelo)

| Dado | Número | O que isso diz sobre a ideia |
|---|---|---|
| Aparelhos que estudaram algum cartão | 23 de 86 (27%) | O problema está no **primeiro contato**: três quartos nunca respondem um cartão |
| Estudaram em mais de um dia | 5 | Quase ninguém chega à "sessão 2". Se a liberação depender de sessões, **quase todo mundo vai ficar só no modo simples** |
| Origem dos aparelhos novos | Link: 29 de 39 (12 estudaram). Direto: 0 de 7 | Quem chega já vem com um baralho. O caminho que mais importa simplificar é **link → primeiro cartão → fim da sessão** |
| Modo de estudo | Acertos: 31 sessões. Livre: 1. Mas metade dos aparelhos que estudaram (13 de 26) mudou a meta ou marcou "Só os que nunca vi" ao menos uma vez (seção 8) | O modo quase não importa; a meta e "só os novos" importam para metade |
| App instalado | 0 usuários reais | Os convites (instalar, lembrete, compartilhar) ainda não converteram |
| Base | ~40 aparelhos novos por semana | Um teste A/B não teria número para dar resposta. O efeito vai ser lido no antes e depois |

## 2. Onde quem começa esbarra hoje

| Momento | O que aparece (inventário) | Peso para um iniciante |
|---|---|---|
| Folha "Baralho recebido" | Começar a estudar · Só adicionar · Agora não | Já está enxuta (P147) |
| Tela do baralho → "Como estudar?" | Modo (3, com 4 metas cada) · Conteúdo · "Só os que nunca vi" · Temas · Favoritos | **Alto**: 6 decisões antes do primeiro cartão. Metade não mexe; a outra metade usa a meta e "só os novos" |
| Sessão | Cartão + Não sei / Mostrar · 3 notas · Pular · Corrigir · Arquivar · Favoritar · Enviar · chip do tema | Médio: a P106 já enxugou, mas ainda sobram 5 ações em volta do cartão |
| **Fim da sessão** | Placar, %, confete, ofensiva, folga, conquista, Compartilhar, "Amanhã N cartões voltam", Me lembrar, Instalar, Mais cartões, Mais uma rodada, Voltar | **Muito alto**: até 6 chamadas competindo no momento em que se decide voltar amanhã (P148) |
| Tela inicial (com baralho) | Ofensiva, sync, frase do dia, "Falta uma sessão", campo Começar, instalar, lista, Organizar, Arquivados, Novo baralho, rodapé com 4 itens | Médio |
| Tela do baralho | Configurar, Enviar, resumo, Estudar, subir de nível, rodapé | Baixo |

## 3. Argumentos a favor

| # | Argumento | Base |
|---|---|---|
| F1 | Menos escolhas, decisão mais rápida e menos abandono (lei de Hick, excesso de escolhas). O gargalo do app é justamente o primeiro cartão | 73% nunca respondem; "Como estudar?" pede 6 escolhas, e só a meta e "só os novos" são usadas |
| F2 | O app já faz isso, e deu certo. A tela sem baralho (P146) esconde quase tudo; Favoritos só aparece com 5 favoritos; "Subir de nível" só com 80% dominados; a dica de favoritos aparece uma vez | `primeiraVez` em `src/ui/Baralhos.tsx:246`, `MINIMO_FAVORITOS`, `tatino-dica-favorito` |
| F3 | É a premissa original do produto, e as últimas decisões do Marcelo foram nessa direção | P106, P111, P123, P146 e os princípios do design system |
| F4 | Uma feature liberada vira **motivo para voltar** ("na próxima sessão você desbloqueia…"), que é o problema número 1 hoje (U8: só 5 estudaram em 2 dias) | Combina com a ofensiva e as conquistas que já existem (`src/core/conquistas.ts`) |
| F5 | Feature apresentada no momento em que faz sentido é entendida; num menu, ela passa despercebida. Ex.: "Lembrar todo dia" logo depois do 1º "Amanhã 9 cartões voltam" | Padrão de jogos e apps de estudo: um recurso de cada vez, liberado em marcos |
| F6 | O fim da sessão fica limpo, e a chamada que mais importa ("amanhã N cartões voltam" + lembrete) ganha força | Fim com até 6 chamadas |
| F7 | Quem chega por link quer estudar aquele baralho, não configurar. Um modo simples deixa link → cartão quase sem atrito | 29 de 39 vêm por link |
| F8 | Dá para medir: hoje há eventos para quase todo botão, e o efeito aparece em "estudou" e "estudou em 2 dias" | `src/core/telemetria.ts` |

## 4. Argumentos contra e riscos

| # | Argumento | Como amenizar |
|---|---|---|
| C1 | Quase ninguém passa da 1ª sessão: liberar "depois de N sessões" na prática esconde as features para sempre da maioria | Liberar por **momento** (gatilho de contexto), não por contagem. Ou seja: a pergunta real é *quais features o iniciante precisa*, e não *quando ele ganha as outras* |
| C2 | Esconder **Enviar** pode cortar o motor de crescimento: o link traz 3/4 dos aparelhos novos | Enviar nunca fica escondido. Ou fica, mas aparece já no fim da 1ª sessão |
| C3 | São dois modos para manter. Cada feature nova precisa de um "nível", e os testes e conferências dobram. Para um projeto de uma pessoa (com IA), é custo contínuo | Um só registro de "o que está liberado" (ex.: `src/core/liberadas.ts`), com regra simples e teste unitário |
| C4 | A pessoa experiente, ou quem reinstala, se sente travada. A sincronização entre aparelhos precisa levar o nível | "Mostrar tudo" em Preferências; quem já tem uso (aparelhos atuais) começa com tudo liberado; o nível vai na sync |
| C5 | Aviso de "nova função liberada" costuma ser ignorado. Tudo de uma vez num só aviso vira mais um pop-up | Liberar em silêncio, com no máximo um destaque leve no lugar onde a feature aparece |
| C6 | Talvez o problema não seja o número de features, e sim o **valor percebido** antes do 1º cartão (prévia do link, P153), ou a falta de motivo para voltar (P148, recém-publicada) | Ler o efeito da P147/P148/P153 antes, para não misturar as causas |
| C7 | Alternativa mais simples: **cortar** o que ninguém usa (como foi com "Desafiar amigos") em vez de criar modos. O modo Livre teve 1 sessão | Levantar o uso real de cada feature no PostHog e decidir: cortar, esconder ou manter |
| C8 | Ajuda, prints e mensagens entre usuários passam a descrever telas diferentes | Pouco relevante hoje (não há tutoriais nem comunidade) |

## 5. Formas de fazer (para o debate, não é decisão)

| Opção | Como funciona | A favor | Contra |
|---|---|---|---|
| A. Enxugar para todos | Cortar ou juntar o que pouco se usa; um só modo | Sem custo de manutenção; vale para todos | Perde features de quem usa |
| B. Liberar por contexto (recomendada para estudar mais a fundo) | Cada feature tem um gatilho: Favoritos após X respostas, Progresso após o 2º dia, Temas após o 2º tema, Renovar após dominar Y… | Resolve C1 e F5; já é o padrão do app | Muitas regras pequenas |
| C. Liberar por sessões | Simples até N sessões concluídas, depois um aviso "liberamos tudo" | Simples de explicar e de programar | C1 e C5: a maioria nunca chega lá |
| D. Níveis / trilha | 3 ou 4 níveis com marcos (como conquistas) | Vira motivo para voltar (F4) | Mais design e mais texto; risco de parecer jogo forçado |

Em qualquer opção: "Mostrar tudo" em Preferências, aparelhos atuais com tudo liberado, e Enviar e a sincronização à vista de quem precisa.

## 6. Proposta de "essencial" para o debate

| Fica no modo simples | Sai até ser liberado |
|---|---|
| Receber baralho, criar com IA (sem material nem "Já tenho as perguntas"), Estudar direto (10 acertos, sem a folha "Como estudar?"), cartão + Não sei / Mostrar / notas, fim com placar + "Amanhã N cartões voltam" + Mais uma rodada + **Enviar**, Preferências | Folha "Como estudar?", temas, favoritos, pular / arquivar / corrigir na sessão, Progresso, ofensiva e conquistas, compartilhar imagem, lembrete (até a 1ª sessão concluída), instalar, backup, sync, configurar baralho, renovar, organizar, arquivados |

## 7. O que você precisa decidir (para seguir o estudo)

| # | Pergunta | Opções |
|---|---|---|
| D1 | O problema é "muitas features" ou "pouco motivo para estudar"? | Ler antes o efeito da P147/P148 (leitura de 5/12) · seguir já |
| D2 | Enxugar para todos (A) ou modo para iniciantes (B/C/D)? | — |
| D3 | Se for liberar: por contexto, por sessões ou por níveis? | B · C · D |
| D4 | Enviar fica sempre visível? | Sim (recomendado) · Só depois da 1ª sessão |
| D5 | ~~Levantar no PostHog o uso real de cada feature~~ | Feito em 30/11 (seção 8) |


## 8. Uso real de cada feature (PostHog, 16/11 a 30/11/2026)

Consulta só de leitura no projeto 740606. Saíram os eventos com `teste: true`, os aparelhos marcados como teste e os 2 aparelhos do Marcelo. Os 2 Android que podem ser da esposa (`4aaae243…`, `8baf6be5…`) ainda não estão identificados: a coluna "sem eles" mostra o número sem os dois. Base: **89 aparelhos**, **23 responderam algum cartão** (21 sem os 2 Android).

**Usadas** (aparelhos que dispararam o evento)

| Feature | Evento | Aparelhos | Sem os 2 Android | Leitura |
|---|---|---|---|---|
| Abrir um link de baralho | `link_aberto` | 46 | 44 | A porta de entrada |
| Estudar (sessão iniciada) | `sessao_iniciada` | 26 | 24 | — |
| Responder cartões | `resposta` | 23 | 21 | 785 respostas |
| Guardar baralho recebido | `recebido_baralho` | 22 | 20 | — |
| Abrir "Criar com IA" | `aprender_aberto` | 15 | 15 | Funil: 15 abrem → 10 nível → 9 copiam → 7 criam o baralho |
| Concluir a sessão | `sessao_concluida` | 12 | 10 | Metade de quem inicia |
| Conquista (marco) | `marco` | 11 | 9 | Aparece sozinha, sem toque |
| Ofensiva do dia | `ofensiva_dia` | 10 | 8 | Idem |
| Folga ganha | `folga_ganha` | 7 | 7 | Idem |
| Estudar pelo cartão "Falta uma sessão" | `ofensiva_estudar` | 6 | 5 | — |
| Pular cartão | `cartao_pulado` | 5 | 4 | 23 pulos |
| "Agora não" no baralho recebido | `recebido_adiado` | 5 | 5 | — |
| Não sei | `nao_sei` | 4 | 2 | 27 toques |
| "Que tal mais cartões?" | `sugestao_mais_cartoes` | 4 | 4 | — |
| Material anexo na IA | `aprender_material` | 3 | 3 | — |
| **Enviar baralho** | `enviar` | 3 | 2 | Pouca gente envia, mas os links trouxeram 46 aparelhos |
| "Minha semana" | `semana_aberta` | 2 | 2 | — |
| Compartilhar imagem, duplicar baralho, mais cartões com IA num baralho, trocar tema de cor, corrigir à mão, Progresso | vários | 1 cada | 1 cada | — |

**Na folha "Como estudar?"** (65 sessões de 26 aparelhos): 13 aparelhos mudaram a meta (5, 15 ou 30 acertos) ou marcaram "Só os que nunca vi" ao menos uma vez (26 das 65 sessões). Modo por tempo: nenhum. Livre: 1. Favoritos: nenhum.

**Nunca usadas por aparelho real** (o evento existe e chega dos aparelhos de teste e do Marcelo)

| Feature | Evento | Disponível desde |
|---|---|---|
| Favoritar cartão | `cartao_favoritado` | 27/11 |
| Arquivar cartão | `cartao_arquivado` | 24/11 |
| Sincronizar aparelhos | `sync_aberto` | 25/11 |
| Backup | `backup_salvo` | antes de 16/11 |
| Renovar com IA | `renovar_aberto` | 28/11 |
| Corrigir cartão com IA | `corrigir_aberto` | antes de 19/11 |
| Escrever cartão / colar lista | `cartao_salvo`, `lista_colada` | antes de 21/11 |
| Organizar baralhos | `baralhos_ordenados` | antes de 21/11 |
| Meta da semana | `meta_semana_definida` | 29/11 |
| Lembrete na agenda | `lembrete_aberto` | 29/11 (cedo para ler) |
| Continuar no celular (QR) | `enviar_qr` | antes de 25/11 |
| Estilo Suave/Clássico | `estilo_escolhido` | antes de 24/11 |
| Instalar (pedido) | `instalar_pedido` | antes de 21/11 (oferecido a 2 aparelhos) |
| Desafio recebido | `desafio_aberto` | — |

**O que isso muda no debate**

| # | Achado | Efeito nos argumentos |
|---|---|---|
| U1 | O que é usado é o caminho essencial: link → guardar → estudar → responder, e criar com IA. Quase tudo o mais tem 0 ou 1 aparelho real | Reforça F1 e F3: para quem usa de verdade, o app já é o "modo simples"; o resto só ocupa tela |
| U2 | A meta e "Só os que nunca vi" são usadas por metade de quem estuda | A folha "Como estudar?" não pode sumir inteira: no máximo, enxugar para meta + "só os novos" e esconder modo, conteúdo, temas e favoritos |
| U3 | Ofensiva, conquista e folga chegam a 7–11 aparelhos sem ninguém tocar | São automáticas: não pesam na escolha, mas pesam no fim da sessão (F6) |
| U4 | Pular e Não sei são usados (4–5 aparelhos); Arquivar, Favoritar e Corrigir, não | Na sessão, ficam Pular e Não sei; Arquivar, Favoritar e Corrigir podem ir para um menu "…" |
| U5 | Base pequena e features recentes (favoritos, renovar, meta da semana, lembrete têm menos de 1 semana) | Para essas, "nunca usada" ainda não é veredito. Para backup, organizar, escrever cartão, corrigir com IA e QR, que existem há mais de uma semana, já é sinal |
| U6 | O C7 ganha força: há candidatos claros a sair ou a ficar escondidos para todos | A opção A (enxugar para todos) passa a ser viável, sem precisar de dois modos |

## 9. Nova linha (30/11): caminho feliz com no máximo 3 opções

Decisão do Marcelo (30/11): **não** esconder features para liberar depois, porque isso traz complexidade. Em vez disso, o caminho feliz fica leve e direto: **receber baralho → estudar → escolher opções → responder → finalizar**. Em cada passo, no máximo 3 opções, na ordem **voltar · ação do estudo · avançar**. Durante o estudo, nada interrompe a pessoa nem a convida a sair do app. As outras features continuam no app, fora do caminho (menu "⋯", tela do baralho, tela inicial, Preferências).

**Regra de contagem:** conta tudo o que se pode tocar na tela, menos o conteúdo do cartão (as alternativas são a própria resposta). O "←" do topo é o "voltar".

### Passo a passo

| Passo | Hoje (o que se pode tocar) | Proposta: voltar · ação · avançar | Para onde vai o resto |
|---|---|---|---|
| 1. Receber baralho (folha) | Agora não · Só adicionar · Começar a estudar (+ "Veio junto o progresso", quando vem) | **Agora não · Só adicionar · Começar a estudar**: já cumpre a regra (P147) | — |
| 2. Estudar (tela do baralho) | ← · Configurar · Enviar · Estudar · QR (computador) · Ver arquivados · Subir de nível · Backup · Preferências | **← · ⋯ · Estudar**. O botão Estudar já começa com a última escolha ("10 acertos · todos os temas", escrito embaixo) | No "⋯": Configurar, Enviar, Ver cartões, Continuar no celular, Criar mais com IA / subir de nível. Backup e Preferências ficam só na tela inicial |
| 3. Escolher opções (folha "Como estudar?") | Fechar · 3 modos · 4 metas · Conteúdo · Só os novos · Temas (marcar todos, cada tema, Favoritos) · Começar | **Fechar · Rodada (5 · 10 · 30 acertos) · Começar**. Abre por "Mudar", ao lado do resumo da rodada, e não é mais obrigatória | Num "Mais opções" fechado dentro da folha: Por tempo, Livre, Só os que nunca vi, Temas, Conteúdo, Favoritos |
| 4a. Responder (antes de ver) | ← · chip do tema · Enviar cartão · Favoritar · Mostrar resposta / alternativas · Não sei · Pular · Corrigir · Arquivar | **← · Mostrar resposta (ou alternativas) · Não sei** | Num "⋯" discreto no topo, ao lado do contador: Pular, Favoritar, Corrigir, Arquivar, Enviar cartão. O chip do tema vira texto, sem toque |
| 4b. Responder (depois de ver) | Acertei · Acertei no chute · Errei (alternativas: Continuar · Foi no chute) | **Errei · Acertei** (alternativas: só **Continuar**). Sai o "no chute" | — |
| 5. Finalizar (fim da sessão) | Compartilhar · Me lembrar todo dia · Instalar · Criar mais cartões com IA · Mais uma rodada · Voltar ao início, mais confete, ofensiva, folga, conquista e placar | **Voltar ao início · Me lembrar amanhã · Mais uma rodada**. Placar, ofensiva, conquista e "Amanhã N cartões voltam" ficam como texto, sem botão. Com o lembrete já criado, a ação do meio some (2 opções) | Compartilhar resultado: selo da ofensiva e Progresso (já existem). Instalar: tela inicial e Preferências. Mais cartões com IA: "⋯" do baralho |

### Por que cada corte

| Corte | Dado ou argumento |
|---|---|
| Folha de opções deixa de ser obrigatória | 44 das 65 sessões saíram com 10 acertos (o padrão), e metade dos aparelhos nunca mudou nada. O "Estudar" direto tira um passo inteiro de quem chega; quem gosta de mudar continua a um toque ("Mudar") |
| Metas 5 · 10 · 30 | 10 é o padrão; 30 foi escolhido por 6 aparelhos e 5 por 4; 15 por 1 e 20 por nenhum. Por tempo: nenhum. Livre: 2 |
| "Só os que nunca vi" e Temas em "Mais opções" | "Só os novos": 5 aparelhos. Favoritos: nenhum. Temas: não há evento que diga se alguém desmarcou um tema (o `sessao_iniciada` só traz quantos foram) |
| Sai o "no chute" | 10 de 785 respostas (1,3%). Dá para medir o mesmo de outra forma depois, se fizer falta |
| Pular, Favoritar, Corrigir, Arquivar e Enviar no "⋯" | Pular: 5 aparelhos. Os outros quatro: 0 ou 1. Continuam a um toque e meio |
| Fim sem Compartilhar, Instalar e IA | Os três levam para fora do app (outro app, a loja, o site da IA) no momento em que a pessoa deveria fechar o ciclo e voltar amanhã. Compartilhar: 1 aparelho. Instalar: 0. Mais cartões: 4 tocaram, 1 salvou |
| "Me lembrar" fica no fim | É a ação que puxa a volta, que é o problema número 1 (só 5 estudaram em 2 dias) |

### Riscos

| # | Risco | Como amenizar |
|---|---|---|
| R1 | Quem envia baralhos perde o botão Enviar à vista (o link traz 3/4 dos aparelhos) | O Enviar fica como o primeiro item do "⋯" do baralho. Ou fica como ícone ao lado do título, e o "⋯" junta o resto (ver D7) |
| R2 | O "⋯" vira gaveta de tudo e esconde o que é útil | Ordem fixa e curta, no máximo 5 itens |
| R3 | Sem a folha obrigatória, a pessoa não descobre "Só os que nunca vi" | O resumo embaixo do Estudar mostra a rodada e tem o "Mudar". Quando sobrarem cartões nunca vistos, o resumo diz "· 12 nunca vistos" |
| R4 | O "no chute" alimenta a nota 2 da repetição espaçada | Sem ele, o acerto conta como 3. O efeito é pequeno com 1,3% de uso |
| R5 | O fim fica sem a "comemoração social" | Confete, pavão e conquista continuam. Só o botão de compartilhar sai |

### O que medir depois (antes e depois, por 2 semanas)

| Medida | Hoje |
|---|---|
| Dos que abriram um link, quantos responderam o 1º cartão | 12 de 29 |
| Sessões iniciadas que chegaram ao fim | 34 de 65 |
| Aparelhos que estudaram em mais de um dia | 5 de 23 |
| Lembretes criados | Começou em 29/11 |

### Decisões

| # | Pergunta | Recomendação |
|---|---|---|
| D6 | O "Estudar" começa direto, e a folha de opções só abre por "Mudar"? | Sim |
| D7 | O Enviar fica no "⋯" do baralho ou como ícone ao lado do título? | Ícone ao lado do título, como hoje: é o que traz gente nova, e fica fora do estudo |
| D8 | Sai o "no chute"? | Sim |
| D9 | No fim, só "Voltar ao início · Me lembrar · Mais uma rodada"? | Sim |
| D10 | As ações do cartão vão para um "⋯" no topo da sessão? | Sim. É o único item além dos 3, mas fica fora da área de resposta |

### Respostas do Marcelo (30/11)

| # | Decisão |
|---|---|
| Corrigir | Fica. O Marcelo gosta de ter a opção de corrigir o cartão: não remover nem esconder |
| D6 | Sim: o Estudar começa direto, e a folha de opções só abre por "Mudar" |
| D7 | O Enviar **do cartão** vai para o "⋯"; o Enviar **do baralho** continua à vista |
| D8 | Sai o "no chute" |
| D9 | O fim da sessão precisa ficar **muito** mais simples. Detalhar junto com o Marcelo (seção 10) |
| D10 | Ele perguntou se há outra opção além do "⋯" no topo (seção 10) |

## 10. Em discussão (30/11)

### D10: onde ficam as ações do cartão

| Opção | Antes de ver a resposta | Depois de ver | Pular, Favoritar, Arquivar, Enviar cartão |
|---|---|---|---|
| A. "⋯" no topo | ← · Mostrar · Não sei, e Corrigir à vista embaixo | Errei · Acertei | No "⋯" do topo, ao lado do contador |
| **B. Ações só depois de ver (recomendada)** | **← · Mostrar · Não sei** (exatamente 3) | Errei · Acertei, e embaixo uma linha discreta "Corrigir · ⋯" | No "⋯" ao lado do Corrigir. O Pular sai: o "Não sei" faz o papel dele |
| C. Tocar e segurar o cartão | ← · Mostrar · Não sei | Errei · Acertei | Folha "Este cartão" (Corrigir, Pular, Favoritar, Arquivar, Enviar), aberta segurando o cartão. Não se descobre sozinho |

Por que B: corrigir, favoritar e arquivar só fazem sentido depois de ver a resposta, e a tela da pergunta fica limpa. O custo é perder o Pular (5 aparelhos, 23 pulos). O "Não sei" conta como erro e o cartão volta na sessão.

### D9: o fim da sessão, elemento por elemento

| # | Elemento hoje | Proposta |
|---|---|---|
| 1 | Pavão e confete (quando bate a meta, conquista ou ≥80%) | Fica, só quando bate a meta |
| 2 | Título ("Meta atingida!", "Mandou bem!", "Sessão concluída") | Fica |
| 3 | Placar em texto ("8 acertos, 2 erros e 1 chute em 11 respostas; 1 pulo") | Sai |
| 4 | "% de acerto" grande | Vira o único número: "8 de 10 certos" |
| 5 | Tempo ("Terminou os cartões em…") | Sai |
| 6 | "Faltam N cartões que você nunca viu" | Sai (o resumo do Estudar já diz) |
| 7 | Ofensiva ("3 dias · Hoje garantido") | Uma linha curta, só na 1ª sessão do dia |
| 8 | Folga ganha | Sai (fica no selo da ofensiva) |
| 9 | Conquista (marco) | Sai daqui (fica no selo da ofensiva e no Progresso) |
| 10 | Compartilhar resultado | Sai (fica no selo e no Progresso) |
| 11 | "Amanhã, N cartões voltam para revisar…" | Fica, mais curto: "Amanhã, 9 cartões voltam." |
| 12 | Me lembrar todo dia | Fica só enquanto não há lembrete |
| 13 | Instalar | Sai (tela inicial e Preferências) |
| 14 | "Que tal mais cartões?" (IA) | Sai (menu "⋯" do baralho) |
| 15 | Mais uma rodada | Fica (avançar) |
| 16 | Voltar ao início | Fica (voltar) |

Resultado: título, "8 de 10 certos", uma linha de ofensiva (às vezes), "Amanhã, 9 cartões voltam." e 2 ou 3 botões: **Voltar ao início · Me lembrar (só sem lembrete) · Mais uma rodada**.

## 11. Feito em localhost (30/11, aguardando o Marcelo testar)

| Pedido do Marcelo | Como ficou |
|---|---|
| Tirar a dica de teclado e a linha Pular · Corrigir · Arquivar | Saíram. Os atalhos de teclado continuam funcionando, só a dica sumiu |
| Corrigir não pode sumir | Fica onde já estava, na folha do resultado: "Cartão errado? Corrigir", depois de responder |
| "⋯" no topo (D10, opção A) | Ao lado do contador. Abre a folha "Este cartão": Pular, Favoritar, Arquivar, Enviar este cartão. A estrela e o ícone de enviar saíram de cima do cartão; um cartão favorito mostra a estrela pequena ao lado do tema |
| D6: Estudar direto | O Estudar começa a rodada com a última escolha. Embaixo: "10 acertos · todos os temas · Mudar"; o "Mudar" abre a folha "Como estudar?" de antes. O evento `sessao_iniciada` ganhou `direto` |
| D8: sai o "no chute" | Pergunta e resposta: Acertei · Errei. Alternativas, V/F e cálculo: só Continuar. No Progresso, "N no chute" só aparece se houver |
| Pavão só às vezes | Só no fim da 1ª rodada de um baralho recebido ("Começar a estudar"). Nas outras sessões, o ícone simples |

Arquivos: `src/ui/Sessao.tsx`, `src/ui/Inicio.tsx`, `src/ui/Importar.tsx`, `src/ui/App.tsx`, `src/ui/Progresso.tsx`, `src/ui/estilo.css`. 393 testes e typecheck ok. Conferido no navegador do agente (375×812, pelo IP da rede): baralho recebido → rodada de 5 → menu "⋯" → só Continuar ao acertar → fim com pavão → tela do baralho com o resumo → Estudar direto → Acertei · Errei.

**Revertido em 04/12 (P164):** o "pavão só às vezes" gerou reclamação de usuários. Pavão e confete voltaram a aparecer em toda rodada com conquista, meta ou 80% ou mais; isso substitui a D14 e as menções a "pavão só na 1ª rodada do recebido" abaixo.

## 12. Fim da sessão: proposta objetiva (D9)

Hoje o fim tem até 14 coisas: pavão, título, placar em frase, "% de acerto", nunca vistos, ofensiva (2 linhas), folga, quadro de conquista, Compartilhar, "Amanhã…" (2 frases), Me lembrar, Instalar, "Que tal mais cartões?" (com texto e botão), Mais uma rodada e Voltar ao início.

### Proposta: uma frase de resultado, uma de amanhã, até 3 botões

```
            (ícone; pavão só na 1ª rodada do recebido)
                     Meta atingida!
             5 de 5 certos · (leque) 2 dias seguidos

           Amanhã, 5 cartões voltam para revisar.

             [        Mais uma rodada        ]
             [   Me lembrar amanhã às 9h     ]   ← só sem lembrete
                     Voltar ao início
```

| Elemento | Fica? | Como |
|---|---|---|
| Título | Sim | "Meta atingida!" ou "Rodada concluída" |
| Placar + % de acerto | Junta numa linha | "5 de 5 certos" |
| Ofensiva | Junta na mesma linha | "· 2 dias seguidos", só na 1ª sessão do dia |
| Amanhã | Sim, uma frase | "Amanhã, 5 cartões voltam para revisar." |
| Mais uma rodada | Sim | Botão principal (avançar) |
| Me lembrar | Só sem lembrete | Botão secundário, já com a hora padrão (9h); toque abre a escolha de agenda de hoje |
| Voltar ao início | Sim | Link (voltar) |

### Para onde vai o que sai

| Sai do fim | Vai para | Já existe lá? |
|---|---|---|
| Placar detalhado (erros, chutes, pulos) | Progresso → Acertos | Sim |
| "Faltam N cartões que você nunca viu" | Tela do baralho ("10 nunca vistos") e o resumo do Estudar | Sim |
| Texto da ofensiva ("Ofensiva começada. Volte amanhã…") | Selo da ofensiva na tela inicial, que abre sozinho quando a ofensiva muda (P123) | Sim |
| Folga ganha | Selo da ofensiva | Sim |
| Quadro "Conquista!" | Selo da ofensiva (abre sozinho com a conquista nova) e Progresso → Ofensiva e conquistas | Parcial: o selo precisa mostrar a conquista nova |
| Compartilhar resultado / conquista | Selo da ofensiva ("Minha semana") e cada bloco do Progresso | Sim |
| Instalar | Tela inicial e Preferências | Sim |
| "Que tal mais cartões?" (IA) | Tela do baralho: Configurar baralho → Criar com IA, e a caixa "subir de nível" | Sim |
| Mudar ou tirar o lembrete depois de criado | Preferências → "Lembrete diário" | **Não**: hoje só existe no fim. Precisa de uma linha nova em Preferências |

### Decisões

| # | Pergunta | Recomendação |
|---|---|---|
| D11 | O fim fica com o desenho acima (título, 1 linha de resultado, 1 de amanhã, até 3 botões)? | Sim |
| D12 | A conquista nova passa a aparecer no selo da ofensiva, e não mais no fim? | Sim |
| D13 | O lembrete ganha uma linha em Preferências (mudar a hora, tirar)? | Sim |
| D14 | O confete continua quando bate a meta, ou só junto com o pavão? | Só junto com o pavão |

## 13. Ajustes pedidos (30/11, segunda rodada)

| Pedido | Situação |
|---|---|
| Tirar textos de apoio como "Ver o cartão" (alça da folha) e "Como foi?" (acima de Acertei · Errei) | Feito em localhost. Com a folha recolhida, a alça ainda diz "Ver o resultado", porque é a única pista para abrir de novo |
| "Que tal mais cartões?" aparece toda hora | Regra proposta abaixo |
| "Me lembrar todo dia" não precisa ser no fim da 1ª sessão; pode aparecer de vez em quando | Regra proposta abaixo |
| Ordem do fim de sessão com foco em compartilhar | A mensagem do Marcelo foi cortada em "a ordem pode ser". Falta ele mandar a ordem |

### Regra hoje e proposta: "Que tal mais cartões?"

Hoje aparece em **todo** fim de sessão: se não há tema com poucos cartões nem tema fraco, cai num texto genérico ("Variar as perguntas ajuda a fixar…").

| Quando aparece (proposta) | Por quê |
|---|---|
| A. O baralho acabou: não sobra cartão nunca visto e a pessoa acertou 80% ou mais na sessão | É quando faltam cartões de verdade |
| B. 1ª sessão de um baralho que **a própria pessoa** criou com IA, com um tema de poucos cartões (regra de hoje, `temaComPoucosCartoes`) | O plano da IA deixou um tema curto. Num baralho recebido, não: quem recebeu não pediu aquele baralho |
| Nunca: no fim de uma rodada qualquer, por tema fraco ou pelo texto genérico | Errar muito pede estudar mais os mesmos cartões, não criar outros |
| No máximo 1 vez por baralho a cada 7 dias | Para não virar rotina |

### Regra hoje e proposta: "Me lembrar todo dia"

Hoje aparece em todo fim de sessão até o lembrete ser criado, inclusive na primeira.

| Quando aparece (proposta) | Por quê |
|---|---|
| A partir do **2º dia** em que a pessoa estudou | Quem voltou num outro dia já mostrou interesse; na 1ª sessão é cedo |
| No máximo 1 vez por semana, e 3 vezes no total ("Agora não" conta) | Mesmo critério do convite para instalar (`src/ui/instalar.ts`) |
| Criado o lembrete, não aparece mais no fim. Mudar ou tirar fica em Preferências (D13) | — |

### Decisões

| # | Pergunta | Recomendação |
|---|---|---|
| D15 | Regra do "Que tal mais cartões?": só A e B, no máximo 1 vez por baralho a cada 7 dias? | Sim |
| D16 | Regra do lembrete: a partir do 2º dia de estudo, 1 vez por semana, 3 vezes no total? | Sim |
| D17 | Qual é a ordem do fim de sessão com foco em compartilhar? (a mensagem foi cortada) | — |

## 14. Feito em localhost (30/11, terceira rodada; aguardando o Marcelo testar)

Decisões: D15 e D16 ok. D17: o Marcelo achou que a ordem do fim melhora com as regras; pediu para fazer tudo (D11, D13 e D14 com a recomendação; D12 ajustado ao "foco em compartilhar": a conquista fica no fim, numa linha só, junto do Compartilhar).

| O quê | Como ficou |
|---|---|
| Fim da sessão | Ícone (pavão e confete só na 1ª rodada do baralho recebido) · título ("Meta atingida!", "Rodada concluída" ou "Tempo esgotado") · **"5 de 5 certos · 1º dia de ofensiva"** (a ofensiva só na 1ª sessão do dia) · conquista numa linha, quando há · **Compartilhar** · "Amanhã, N cartões voltam para revisar." · lembrete e "Que tal mais cartões?" só pela regra · **Mais uma rodada** · Voltar ao início (link) |
| Saíram do fim | Placar em frase, "% de acerto", tempo, "faltam N nunca vistos", texto longo da ofensiva, folga, convite para instalar, "Os cartões errados voltam primeiro…" |
| "Que tal mais cartões?" (D15) | `motivoMaisCartoes` em `src/core/sugestao.ts`: baralho visto por inteiro com 80% ou mais, ou tema com poucos cartões na 1ª sessão de um baralho criado pela pessoa. No máximo 1 vez por baralho a cada 7 dias (`tatino-sugestao-ia`). Sem tema fraco e sem texto genérico |
| "Me lembrar todo dia" (D16) | `deveOferecerLembrete` em `src/core/lembrete.ts`: a partir do 2º dia de estudo, 1 vez a cada 7 dias, 3 no total (`tatino-lembrete-oferta`) |
| Lembrete em Preferências (D13) | Bloco "Lembrete diário": criar, trocar o horário ou "Não lembrar mais" (avisa para apagar o evento da agenda). Evento novo `lembrete_tirado` |
| Textos de apoio | Saíram "Ver o cartão" e "Como foi?" |

Testes novos em `src/core/regrasFim.test.ts` (12). 405 testes, typecheck e build ok. Conferido no navegador do agente (375×812): 1ª rodada do recebido (pavão, conquista, Compartilhar, amanhã, mais cartões, sem lembrete) → 2ª rodada (só resultado, Compartilhar e botões) → 2º dia simulado (aparece o lembrete) → rodada seguinte (não repete) → Preferências com e sem lembrete.
