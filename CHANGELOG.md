# Changelog

Mudanças do Filidilo (antes tatino.), da mais recente para a mais antiga. As versões seguem [SemVer](https://semver.org/lang/pt-BR/): o primeiro número sobe quando o jeito de usar muda, o do meio a cada novidade, o último a cada correção. A versão em uso aparece no rodapé de todas as telas.

## [3.54.0] — 2026-12-08

### Novidades

- **Exatamente como escrevi.** Em "Já tenho as perguntas", agora dá para escolher que perguntas e respostas fiquem como você escreveu. A IA só separa o texto, e o app confere cada trecho com o que você colou: o que vier diferente é recusado, e o que ficar de fora aparece na conferência. No estudo, aparecem todas as suas alternativas (só a ordem muda), sem outros enunciados, e a IA não renova nem corrige esses cartões. Vale para pergunta e resposta, alternativas, verdadeiro ou falso e lacunas. Cada pergunta precisa vir com a resposta no texto.

### Correções

- Valores em dinheiro, como "R$ 10 e R$ 20", deixam de aparecer deformados como se fossem fórmula.

## [3.53.0] — 2026-12-08

### Novidades

- **Explicações que ensinam.** Nos cartões novos criados pela IA, a explicação depois da resposta passa a ter duas frases: uma diz por que a resposta é essa, a outra ajuda a entender ou a lembrar. Nas perguntas que você mesmo escreveu, ela continua curta.

### Mudanças

- **30 cartões por pedido em Criar com IA.** Saiu a escolha entre 10, 20 e 40: cada pedido por assunto ou texto cria 30 cartões. Com PDF ou imagem, a IA continua perguntando quantos você quer, até 30 por vez.
- **Respostas mais leves.** A IA gasta menos texto com formatação, e os 30 cartões cabem melhor numa resposta só.

## [3.52.1] — 2026-12-04

### Correções

- **O pavão voltou a comemorar no fim da sessão.** Quando você bate a meta, ganha uma conquista ou acerta 80% ou mais (com 10 respostas ou mais), ele abre o leque e sacode a cauda junto com o confete, em qualquer rodada.

## [3.52.0] — 2026-11-30

### Novidades

- **A IA cria perguntas de alternativas que valem sem as alternativas.** Depois de dois acertos seguidos, o cartão aparece só com a pergunta, para você responder de cabeça. As instruções de Criar com IA, Aprender, Renovar e Corrigir agora pedem perguntas que funcionam assim: nada de "qual das alternativas", "qual destes", "assinale" ou "qual NÃO é".
- **Renovar com IA reescreve as perguntas que dependiam das alternativas.** Os cartões antigos assim aparecem na lista de renovar.
- **Aviso de instrução antiga.** A instrução leva um código que a IA devolve. Se você colar uma resposta feita com uma instrução antiga, o app avisa; os cartões entram do mesmo jeito.

### Correções

- **Pergunta que só faz sentido com as alternativas não aparece mais sem elas.** Cartões como "Qual das alternativas…", "Assinale a incorreta" ou "…exceto:" continuam com as alternativas, mesmo depois de dois acertos. Vale para os cartões que você já tem.
- **Questão de prova não é reescrita ao renovar.** A pergunta, as alternativas e a resposta de uma questão que pede a incorreta ou a exceção ficam como você colou.

## [3.51.0] — 2026-11-30

### Novidades

- **Tela do baralho mais limpa.** Ficaram só o título, uma linha de progresso, o botão Estudar e "Mudar a rodada". A meta da rodada aparece dentro do botão ("13 para rever · 10 acertos"). Configurar baralho, os cartões arquivados e, no computador, Continuar no celular foram para o menu "⋯" do topo, ao lado do Enviar.
- **"Que tal subir de nível?" no fim da sessão.** Quando você acerta quase tudo com facilidade, o convite para criar cartões um nível acima aparece no fim da rodada, e não mais na tela do baralho.

### Correções

- **O convite para subir de nível não contradiz mais o Criar com IA.** Ele usa a mesma régua (as últimas respostas, com acerto e facilidade); antes podia convidar a subir e, logo depois, a IA sugerir algo mais fácil.

## [3.50.2] — 2026-11-30

### Correções

- **A marca de favorito voltou para o canto do cartão.** Um toque marca ou desmarca o cartão, como antes da v3.50.0.

## [3.50.1] — 2026-11-30

### Correções

- **O botão Pular voltou para a tela do cartão.** Ele fica ao lado do "Não sei", antes de responder, e manda o cartão para o fim da rodada.

## [3.50.0] — 2026-11-30

### Novidades

- **Estudar ficou mais direto.** O botão Estudar já começa a rodada com a sua última escolha, que aparece embaixo dele ("10 acertos · todos os temas"). Para mudar, toque em "Mudar".
- **Tela do cartão mais limpa.** Saíram a dica de teclado e a linha Pular · Corrigir · Arquivar. Pular, Favoritar, Arquivar e Enviar este cartão ficam no "⋯" do topo. Corrigir continua no resultado, depois de responder.
- **Respostas mais simples.** Na pergunta e resposta, só Acertei ou Errei. Nas alternativas, só Continuar. O "no chute" saiu.
- **Fim de sessão mais objetivo.** Um resultado ("5 de 5 certos"), o compartilhar logo abaixo, quantos cartões voltam amanhã e Mais uma rodada. O pavão comemora a primeira rodada de um baralho recebido.
- **"Que tal mais cartões?" só quando faz sentido:** quando você já viu o baralho todo e foi bem, ou quando um tema do seu baralho ficou com poucos cartões. No máximo uma vez por semana em cada baralho.
- **O convite para o lembrete diário aparece de vez em quando**, a partir do segundo dia de estudo. E o lembrete ganhou um lugar em Preferências, para trocar o horário ou parar de lembrar.

## [3.49.1] — 2026-11-30

### Correções

- **As alternativas dos cartões criados com IA entregavam menos a resposta.** Às vezes a IA escrevia a resposta certa de outro jeito que se destacava das erradas, como "Grupo jacobino" entre "Girondinos" e "Bonapartistas". Agora a instrução pede de 1 a 3 formas da certa, só quando houver uma boa, e nenhuma outra forma quando a resposta é um nome (de pessoa, grupo, lugar, obra…). Vale para os baralhos criados a partir de agora.

## [3.49.0] — 2026-11-29

### Novidades

- **Estudar pelo teclado no computador.** Na sessão de estudo, espaço (ou Enter) mostra a resposta e segue para o próximo cartão, os números escolhem a alternativa ou como foi (1 Acertei, 2 Acertei no chute, 3 Errei) e N é "Não sei". Uma linha discreta embaixo do cartão lembra os atalhos; no celular, nada muda.
- **Estudar no celular.** No computador, a tela do baralho ganhou "Continuar no celular (QR code)", embaixo de Estudar: abre o QR code do baralho, já com o seu progresso, para continuar no celular apontando a câmera.

### Correções

- **O baralho recebido não se perde mais ao bloquear o celular.** Se a página recarregar com a janela "Baralho recebido" aberta, ela volta, esperando a sua escolha.
- As perguntas de amostra do baralho recebido não mostram mais meia linha cortada embaixo.

## [3.48.0] — 2026-11-29

### Novidades

- **A prévia do link mostra as perguntas.** Quando você manda um baralho pelo WhatsApp (ou outro app de conversa), a prévia traz duas perguntas do baralho embaixo do nome, para quem recebe ver do que se trata antes de abrir.

## [3.47.0] — 2026-11-29

- **Link vencido com um caminho.** Quem abre um link que já expirou, sem nenhum baralho ainda, recebe o convite para criar os próprios cartões: o botão "Digitar um assunto" leva direto ao campo. Os links enviados de versões antigas do app passam a valer 30 dias, e não mais 2 horas.

## [3.46.0] — 2026-11-29

- **Do link ao primeiro cartão com um toque.** Ao abrir um baralho recebido, o botão principal agora é "Começar a estudar": guarda o baralho e já abre uma rodada curta de 5 acertos. Quem quer só guardar para depois usa "Só adicionar".

## [3.45.0] — 2026-11-29

- **Instalar na hora certa.** Ao terminar uma sessão, o app sugere pôr o Filidilo na tela inicial ("Volte amanhã com um toque"), com o passo a passo do seu aparelho. Antes, o convite só aparecia a partir da segunda abertura, e quase ninguém chegava lá. "Agora não" adia por uma semana, e "Não perguntar mais" encerra.

## [3.44.0] — 2026-11-29

- **Um motivo para voltar amanhã.** No fim da sessão, o app diz quantos cartões voltam para revisar amanhã, que é a hora certa de rever, antes de esquecer.
- **Lembrete todo dia na sua agenda.** "Me lembrar todo dia", no fim da sessão, cria um aviso diário no Google Agenda ou na agenda do iPhone, no horário que você escolher (8h, 9h, 13h ou 20h). O aviso abre o Filidilo, e você pode apagá-lo quando quiser, na própria agenda.
- **Estudar começa pelo que está para revisar.** Na tela inicial, o Estudar do cartão "Falta uma sessão hoje" leva ao baralho com mais cartões para revisar hoje.

## [3.43.0] — 2026-11-29

- **O app começa vazio, sem baralho de exemplo.** Quem abre pela primeira vez vê só a pergunta "O que você quer aprender hoje?", com o campo para digitar o assunto. O rodapé mostra apenas Preferências até existir o primeiro baralho.
- **O baralho One Piece sai de quem nunca o usou.** Se você nunca respondeu, editou nem mudou nenhum cartão dele, ele some deste aparelho. Quem já estudou com ele, ou usa a sincronização, continua com o baralho.

## [3.42.3] — 2026-11-29

- **Colunas só com o que o comando promete.** Um cartão "Ligue cada satélite galileano…" vinha com luas que não são galileanas, porque a IA completava o grupo até ter 6 pares. Agora um grupo pequeno fica só com os itens dele (4 ou 5 pares), e grupo com menos de 4 não vira colunas.

## [3.42.2] — 2026-11-29

- **Ligar colunas sem dúvida de qual é o par.** A IA passa a criar cada item com um traço que só o seu par tem. Antes vinham descrições que serviam para dois itens, como "Gira em torno de uma estrela", que vale para qualquer planeta. Itens da mesma viagem ou do mesmo acontecimento também não entram mais juntos, e os tipos não se misturam no mesmo cartão.

## [3.42.1] — 2026-11-29

- **A resposta certa não se entrega pelo jeito da frase.** Nas alternativas criadas pela IA, as formas da resposta certa passam a ter a mesma construção das erradas: se as erradas começam com verbo, a certa também; se nenhuma errada tem artigo ou parênteses, a certa também não tem. Antes dava para chutar a certa por ser a única diferente ("O cavalo" entre "Bispo", "Torre", "Dama").
- Se a IA mandar uma forma da certa diferente das erradas, o app tira essa forma do cartão. Se for a própria resposta certa, o app pede à IA para reescrever, no pedido de correção.

## [3.42.0] — 2026-11-28

- **Conferir cartões sem rolar tanto.** Depois de criar com IA, cada cartão aparece fechado, só com o tipo e a pergunta, sem a resposta. Toque para abrir e ver tudo (os outros enunciados, as alternativas, os pares); toque de novo para fechar. Dá para desmarcar sem abrir, e "Abrir todos" abre a lista inteira de uma vez.
- Vale para Criar com IA, Aprender e Renovar com IA.

## [3.41.0] — 2026-11-28

- **Respostas curtas, de um fato só.** A IA passa a criar cada cartão com uma pergunta e uma resposta só, de até 15 palavras. Resposta em lista ("cite as 5 causas…") vira um cartão para cada parte, e você sabe na hora se acertou.
- Se a IA mandar uma resposta longa, o app pede a ela para dividir, no pedido de correção.
- Em Renovar com IA, os cartões que você já tem com resposta longa também aparecem, para serem divididos.
- As perguntas que você mesmo escreveu ("Já tenho as perguntas") continuam com as suas palavras.

## [3.40.0] — 2026-11-28

- **Mais cartões de escolher, menos perguntas abertas.** A IA passa a receber a quantidade exata de cada tipo: a maioria vira alternativas, verdadeiro ou falso, lacunas e ligar colunas, em que você sabe na hora se acertou. A pergunta aberta fica em no máximo 15% dos cartões.
- Em Aprender, cartões de cálculo só aparecem quando o assunto pede contas (física, matemática, finanças…).

## [3.39.0] — 2026-11-28

- **Novo tipo de cartão: ligar colunas.** Para o que vem em pares (autor e obra, termo e definição, país e capital): toque num item da esquerda e depois no da direita que combina. A cada vez aparecem 4 pares diferentes, com a ordem trocada, e só conta acerto com todos certos; no fim, você vê quais pares acertou.
- A IA passa a criar cartões de ligar colunas quando o assunto tiver pares, em Aprender e em Criar com IA.
- Um baralho recebido de uma versão mais nova do Filidilo entra mesmo se tiver um tipo de cartão que esta versão ainda não conhece: só esse cartão fica de fora.

## [3.38.0] — 2026-11-28

- **Renove os cartões que você já tem.** Em Configurar baralho → Renovar com IA, escolha um tema: a IA acrescenta aos cartões antigos outros enunciados, outras formas da resposta certa e outras alternativas, como nos cartões novos. Vai em blocos de até 15 cartões, na mesma conversa com a IA, e dá para parar e continuar depois.
- **O progresso continua.** Cada cartão renovado é o mesmo cartão: acertos, favorito e arquivado ficam como estavam.
- **Perguntas abertas viram alternativas** quando dá: "Quem é Coby?" passa a mostrar descrições para você escolher, e assim fica claro se você acertou.
- Antes de salvar, você confere cada cartão e desmarca o que não quiser trocar.

## [3.37.0] — 2026-11-28

- **A mesma pergunta, de jeitos diferentes.** Os cartões criados com IA agora vêm com variações: a pergunta aparece com outros enunciados, a resposta certa com outras palavras e as alternativas erradas mudam a cada vez. Assim você estuda o conteúdo, e não a posição das respostas. O progresso continua sendo o do cartão.
- **Verdadeiro ou falso com outras afirmações.** Cada cartão de V/F traz outras afirmações sobre o mesmo fato, umas verdadeiras e outras falsas, e uma delas aparece a cada vez, com a explicação dela.
- **Erradas melhores.** A IA passa a mandar só alternativas erradas que fazem sentido para o assunto, e o app tira formas da resposta certa que a entregariam (mais longas que as outras ou só com um ponto a mais).
- **Mais cartões na mesma conversa.** O pedido de mais cartões já traz as regras novas, mesmo numa conversa começada antes desta versão.
- Os cartões que você já tem continuam como estão. Nos cartões novos, a lista de cartões mostra os outros enunciados e afirmações.

## [3.36.0] — 2026-11-27

- **Estilo Suave para todos.** Cantos redondos, cartões em degradê com as cores da logo e botões arredondados viram o jeito padrão do Filidilo. Prefere o visual de antes? Em Preferências → Estilo, escolha Clássico.
- **Dois temas novos: Plumagem e Ocelo.** Inspirados no pavão de leque aberto, agora ficam junto dos outros temas em Preferências.

## [3.35.1] — 2026-11-27

- **Sai o "Desafiar amigos".** A opção ficava escondida dentro de "Enviar cartão" e quase ninguém usava. Links de desafio que você já mandou continuam abrindo: quem tocar responde o cartão e pode salvar.
- O rodapé volta a mostrar a versão certa.

## [3.35.0] — 2026-11-27

- **Baralho recebido não se perde mais.** Ao abrir um link de baralho, a janela "Baralho recebido" não fecha mais com um toque fora dela e mostra algumas perguntas do baralho.
- **"Agora não" guarda para depois.** Se você ainda não quiser adicionar, o baralho fica esperando no topo de Meus baralhos, com "Ver o baralho" e "Descartar", por até 7 dias.

## [3.34.4] — 2026-11-27

### Correções

- Em Meus baralhos, os links do rodapé (Progresso, Backup, Sincronizar e Preferências) ficam em duas colunas alinhadas. Antes, no celular, Preferências caía sozinho na linha de baixo.
- Ícone da aba do navegador mais nítido: só a pena, sem o quadrado escuro, que sumia nas abas escuras.

## [3.34.3] — 2026-11-27

### Correções

- Em celulares com a fonte ou o zoom do sistema aumentados, o Filidilo aparecia todo maior que o normal: letras e botões grandes, o nome do app espremido no topo e a abertura fora do centro. Agora o app volta ao tamanho dele em qualquer celular, com a mesma proporção entre títulos, textos e botões.
- O nome **filidilo** no topo das telas voltou ao tamanho normal (tinha ficado pequeno na versão 3.34.2).

## [3.34.2] — 2026-11-27

### Correções

- No Android, com o app instalado, a tela podia ficar maior que o celular: dava para arrastar para o lado, o zoom com dois dedos entortava tudo e as letras apareciam enormes. Agora o Filidilo usa o tamanho de letra dele, sem zoom de pinça, e nada passa da largura da tela.

## [3.34.1] — 2026-11-27

### Correções

- Nos cartões, o rótulo de cima (como "Escolha a alternativa correta") estava colado na pergunta. Agora há um respiro entre o rótulo, a pergunta e as alternativas.

## [3.34.0] — 2026-11-27

### Novidades

- **Favoritos: marque os cartões em que quer focar** (por exemplo, os que caem na prova). Toque na fita no canto de cima do cartão, no estudo ou na lista de cartões. Ligada, ela fica dourada.
- **Favoritos vêm primeiro.** No Estudar, os favoritos que você ainda não respondeu hoje aparecem antes dos outros. Depois de respondidos, voltam no ritmo normal de revisão.
- **Estude só os favoritos.** Com 5 ou mais, aparece a linha "Favoritos" no topo dos temas, em Como estudar?. Marque-a para uma rodada só com eles.
- Na lista de cartões, "Mostrar" ganhou a opção "Favoritos".
- Os favoritos vão no backup e na sincronização entre aparelhos. Ao enviar um baralho para outra pessoa, eles não vão junto.

## [3.33.0] — 2026-11-25

### Novidades

- **Sincronize seus aparelhos, sem conta e sem senha.** Toque no ⟳ no alto de Meus baralhos (ou em Sincronizar, no rodapé) e em "Começar neste aparelho". Aparece um código e um QR: no outro celular ou computador, aponte a câmera para o QR (ou digite o código em "Tenho um código"). Pronto: baralhos, progresso, ofensiva e conquistas passam a andar juntos.
- **Sincroniza sozinho** ao abrir o app, ao terminar uma sessão e quando a internet volta. Sem internet, o app continua funcionando como sempre, e as novidades sobem depois.
- **Tudo vai cifrado.** Só os seus aparelhos conseguem ler o que é sincronizado. Guarde o código: sem ele não há como recuperar os dados se você perder todos os aparelhos. Em Sincronizar dá para trocar o código ou desligar um aparelho.
- **Restaurar backup ficou mais esperto:** junta cartão a cartão e não traz de volta o que você excluiu.

## [3.32.1] — 2026-11-25

### Correções

- As imagens de compartilhar e os convites agora mostram o endereço curto do Filidilo (filidilo.britin.workers.dev), que abre o app do mesmo jeito.

## [3.32.0] — 2026-11-25

### Novidades

- **Compartilhar mais leve.** A folha Enviar ficou só com o que importa: Compartilhar link e Copiar link. O QR code e o envio como arquivo continuam lá, embaixo, num toque.
- **Links valem 30 dias.** Antes eram 2 horas, e a mensagem avisava o horário. Agora o link dura 30 dias (desafios também) e ninguém precisa se preocupar com prazo.
- **Mensagem nova junto com o link:** "Bora estudar Química comigo? São 24 cartões no Filidilo." No WhatsApp, a prévia mostra o nome do baralho e quantos cartões ele tem.
- **Um link por baralho.** Mandar o mesmo baralho de novo usa o mesmo link. Se você mudar o baralho, quem já tem o link passa a abrir a versão nova.

## [3.31.0] — 2026-11-25

### Novidades

- **Imagem de compartilhar com a cara da tela de fim de sessão.** Ao terminar uma sessão, "Compartilhar" agora mostra imagens claras, como a própria tela: o leque do pavão, o seu % de acerto, os dias seguidos e a conquista no cartão de borda dourada. Escolha entre três jeitos: **Tela** (igual à tela do app), **Conquista** (a conquista em destaque) e **Painel** (seus números lado a lado). Funciona no Story e no Quadrado, com ou sem o nome do baralho.

## [3.30.0] — 2026-11-25

### Novidades
- **Cartões mais misturados no Estudar.** Os temas se revezam de verdade, e cada sessão sai numa ordem nova, sem repetir a anterior.
- **Mais cartões novos.** A sessão começa por um cartão que você nunca viu e alterna novos com os que precisam de revisão. Os que você já acertou esperam a vez deles e só voltam depois dos novos.
- **O cartão que você errou volta um pouco mais tarde** na mesma sessão, depois de 6 a 10 cartões.

## [3.29.1] — 2026-11-24

### Novidades
- **Mais um tema especial: Ocelo.** Fundo rosa e cartões no verde, turquesa e azul do olho da pena do pavão. Por enquanto aparece bloqueado, como o Plumagem.

## [3.29.0] — 2026-11-24

### Novidades
- **Temas especiais.** Em Preferências, um grupo novo, além dos temas claros e escuros: temas que vão aparecer em ocasiões especiais. O primeiro é o **Plumagem**, com as cores do pavão de leque aberto. Por enquanto ele aparece bloqueado.

## [3.28.0] — 2026-11-24

### Novidades
- **Link com prévia no WhatsApp.** O link de um baralho, de um cartão ou de um desafio chega com a imagem do Filidilo, o título e uma descrição, em vez de só o texto.
- **Texto do link mais claro.** Ao compartilhar um baralho, a mensagem diz quantos cartões ele tem e convida a estudar.

## [3.27.0] — 2026-11-24

### Novidades
- **Selo de ofensiva mais discreto.** Em Meus baralhos, o selo do topo agora fica fechado, só com o ocelo. Na primeira vez do dia, ou quando a ofensiva muda (um dia a mais, dia garantido, folga ganha ou usada), ele abre sozinho para o lado, mostra as folgas, os dias seguidos e o ✓, e com 7 dias ou mais o ocelo vira o leque. Uma luz dá a volta no contorno e ele fecha depois de alguns segundos. Tocar nele continua abrindo Minha semana. Com "reduzir movimento" ligado, ele só aparece e some, sem pulo nem luz.

## [3.26.2] — 2026-11-24

- O estilo Suave foi desligado por enquanto: todo mundo volta ao Clássico enquanto ele é refinado. Em Preferências → Estilo, o Suave aparece como "Em breve".

## [3.26.1] — 2026-11-24

- No tema Areia, links e botões de texto (como "Configurar baralho") passam a usar o mesmo azul-noite do resto da tela, em vez de um azul fora da paleta.

## [3.26.0] — 2026-11-24

- O estilo **Suave** chegou a todas as telas: cantos mais arredondados, cartões sem borda com sombra leve, botões arredondados e fundo em degradê. A tela do baralho e a Meta da semana, em Seu progresso, ganharam um cartão de destaque.
- Nos temas escuros, os destaques usam só a cor do próprio tema; antes, alguns puxavam para o verde.
- Quem prefere o visual de antes escolhe **Clássico** em Preferências → Estilo.

## [3.25.0] — 2026-11-24

- Meus baralhos ganhou um visual novo, o estilo **Suave**: uma saudação no topo ("Bom dia", "Boa tarde" ou "Boa noite") com uma frase sobre o seu dia de estudo, cartões com cantos bem arredondados e um degradê leve das cores da logo (cada baralho com a sua cor) e botões arredondados.
- A saudação e a frase aparecem também no estilo antigo, agora chamado **Clássico**.
- Em Preferências, a escolha nova **Estilo** troca entre Suave e Clássico. Ela vale com qualquer tema de cor e, por enquanto, muda só a tela Meus baralhos.
- O convite para instalar o app ficou com "Agora não" e "Como instalar" lado a lado.

## [3.24.0] — 2026-11-24

### Estatísticas de uso
As estatísticas anônimas ficaram mais completas, para entender melhor como o Filidilo é usado. Continuam sem nome, sem e-mail e sem o texto dos cartões, e dá para desligar em Preferências.
- Passam a dizer o tipo de aparelho (iPhone, Android ou computador), por onde a pessoa chegou (link, arquivo, convite, imagem compartilhada ou direto), quanto conteúdo tem, quanto tempo estuda em cada sessão, quantos cartões vão em cada envio e quando algo dá errado (só o tipo do erro).
- O endereço nas imagens compartilhadas e no convite ganhou uma marca (`?de=convite` ou `?de=imagem`), que some assim que o app abre.

### Corrigido
- Desligar as estatísticas não avisava que foram desligadas, e um envio repetido ao fechar o app podia ser contado duas vezes.

## [3.23.2] — 2026-11-24

- A tela de compartilhar imagem cabe inteira na tela do celular: a prévia diminui para caber e os botões ficam sempre à vista, sem precisar rolar. O botão de fechar virou um X no topo.
- No computador, a tela de compartilhar abre no centro, com a imagem à direita e as opções e os botões à esquerda, junto com o texto que vai com a imagem.

## [3.23.1] — 2026-11-24

### Corrigido
- Nos temas escuros, os botões de opção, as caixas de marcar e as listas apareciam claros quando o aparelho estava no modo claro. Agora seguem o tema escolhido.
- No editor de cartão, os quatro tipos (Pergunta e resposta, Verdadeiro ou falso, Alternativas, Lacunas) ficam em duas linhas, sem nomes quebrados.
- O aviso "+1 folga guardada" no fim da sessão usa as cores do tema, não mais o amarelo de alerta.

## [3.23.0] — 2026-11-24

### Novidades
- **Compartilhe cada parte do seu progresso.** Em Seu progresso, cada bloco tem agora o botão de compartilhar: meta da semana, ritmo, acertos, temas que você mais estuda, onde mais erra, cartões dominados, metas das sessões e ofensiva. Cada um vira uma imagem própria, em Story ou Quadrado, com o texto e o link do Filidilo. Com um baralho escolhido no filtro, você decide se o nome dele aparece.

## [3.22.0] — 2026-11-24

### Novo
- **Temas.** Em Preferências, a seção Aparência virou **Temas**, com cinco opções feitas só com as cores da pena do Filidilo: **Areia** (claro, papel creme), **Lagoa** (claro, turquesa), **Noite** (escuro, o de sempre), **Cobalto** (escuro, azul-marinho) e **Pavão** (escuro, verde-pavão).
- Cada tema tem uma cor viva para os detalhes: o que está selecionado fica preenchido, e o foco, as barras de progresso e o "hoje" da ofensiva ganham cor.

### Mudou
- O tema claro ficou mais quente e firme: o azul antigo, que não era da marca, saiu.
- A folga guardada aparece como a gota turquesa do símbolo, e o selo da ofensiva com o dia garantido usa a cor do tema.
- Os campos de texto, o texto de exemplo dentro deles e os botões desativados ganharam cores do próprio tema.
- Quem usava o tema Claro passa para o Areia. Quem usava o Escuro continua no Noite. Quem nunca escolheu abre no Areia ou no Noite, conforme o modo do aparelho. A opção "Usar tema do aparelho" saiu: depois de escolher, o tema fica fixo.

## [3.21.0] — 2026-11-24

### Novo
- **Seu progresso.** Uma tela nova, no rodapé de Meus baralhos (e em "Ver meu progresso", na Minha semana), mostra como está o seu estudo: dias estudados, respostas e tempo de estudo, a porcentagem de acertos e se ela subiu, os temas que você mais estuda, onde mais erra (com um atalho para estudar o tema), os cartões dominados de cada baralho, as metas de sessão batidas, a ofensiva e as conquistas. Dá para ver os últimos 7 dias, 30 dias ou tudo, de todos os baralhos ou de um só.
- **Meta da semana.** Em Seu progresso, escolha quantos dias ou minutos quer estudar por semana. Ao bater a meta, ela vira conquista no fim da sessão.
- O tempo de estudo passa a ser contado a partir desta versão, só com o app aberto na tela. O backup leva as sessões, o tempo e a meta.

## [3.20.9] — 2026-11-24

### Mudou
- **Aparência agora se chama Preferências.** A tela reúne o tema, Instalar o app, Enviar estatísticas de uso e Indicar o Filidilo, e o nome antigo só falava do tema. O botão do rodapé e o título da tela mudaram; o tema fica na seção Aparência, dentro dela.

### Corrigido
- No estudo, depois de tocar em Corrigir → "Corrigir eu mesmo", agora dá para mudar de ideia e usar "Corrigir com IA" na própria tela de edição. Ao salvar a correção, você volta ao estudo com o cartão corrigido.

## [3.20.8] — 2026-11-24

### Mudou
- O rodapé de Meus baralhos ficou só com Backup e Aparência. Para indicar o Filidilo a alguém, use Aparência → Indicar o Filidilo.

## [3.20.7] — 2026-11-24

### Corrigido
- No fim do estudo, o botão "Criar cartões sobre…" da caixa "Que tal mais cartões?" agora ocupa a largura toda da caixa e fica alinhado com os botões de baixo. O mesmo vale para "Criar cartões um nível acima", na tela do baralho.

## [3.20.6] — 2026-11-24

### Mudou
- A tela inicial ficou mais limpa: o quadro "Sua semana", que aparecia de domingo a terça, saiu. Para compartilhar a sua semana, toque no selo de dias seguidos, no alto da tela.

## [3.20.5] — 2026-11-24

### Mudou
- Os links de texto ("Agora não", "Não perguntar mais", "Voltar", "Desfazer" e outros) perderam o sublinhado azul: agora aparecem em negrito, na cor do Filidilo, com um fundo suave ao tocar.

## [3.20.4] — 2026-11-24

### Corrigido
- O rodapé de Meus baralhos estava desalinhado. Agora Backup, Aparência e Indicar o Filidilo ficam numa linha só, centrados, com o aviso de que funciona sem internet e a versão logo abaixo.

## [3.20.3] — 2026-11-24

### Corrigido
- As perguntas de alternativas paravam de mostrar as alternativas cedo demais: um acerto bastava, e desde a 3.20.0 basta tocar em "Continuar". Agora as alternativas só somem depois de dois acertos seguidos. Se você errar ou chutar depois disso, elas voltam.

## [3.20.2] — 2026-11-24

### Corrigido
- Abrir um baralho recebido por link ou pelo "Compartilhar" às vezes repetia a abertura e caía em Meus baralhos sem o baralho. Acontecia quando havia uma versão nova do app: ele se atualizava sozinho no meio e perdia o que tinha chegado. Agora o baralho abre normalmente e a versão nova fica no aviso "Atualizar" (ou entra na próxima vez que você abrir o app).

## [3.20.1] — 2026-11-24

### Correção
- Na tela do baralho, a caixa "Você já domina quase tudo. Quer subir de nível?" agora tem a mesma largura do botão Estudar e fica separada dele.

## [3.20.0] — 2026-11-24

### Estudar com menos botões
- **"Não sei" antes da resposta, em todos os cartões.** Nos cartões de pergunta e resposta, o "Não sei" agora fica logo abaixo de "Mostrar resposta", como já era nas alternativas. Ele mostra a resposta e o cartão volta daqui a pouco.
- **Três opções ao ver a resposta:** Acertei, Acertei no chute ou Errei.
- **Acertou nas alternativas?** Agora é só Continuar ou, se foi no chute, Foi no chute.

## [3.19.0] — 2026-11-24

**Arquive cartões sem perder nada**
- Tem um cartão que volta demais e não quer mais vê-lo? Toque em **Arquivar** embaixo dele durante o estudo. Ele sai do estudo na hora, e o aviso permite desfazer.
- O cartão arquivado não aparece mais no estudo nem nas contagens do baralho, mas o texto e o progresso continuam guardados.
- Na tela do baralho aparece "N cartões arquivados · Ver". Em Configurar baralho → Ver e editar, escolha **Arquivados** para ver esses cartões e desarquivar quando quiser.
- Também dá para arquivar pela lista de cartões e pelo Editar cartão.
- Ao enviar o baralho para outra pessoa, os cartões arquivados vão como cartões comuns.

## [3.18.0] — 2026-11-23

**O pavão aparece mais**
- A dança do pavão na abertura agora toca toda vez que você abre o Filidilo, não só na primeira vez do dia. Para pular, é só tocar na tela.
- Quando você bate a meta, ganha uma conquista ou acerta 80% ou mais, o pavão comemora no fim da sessão: abre o leque e sacode a cauda junto com o confete.
- Com "reduzir movimento" ligado no aparelho, o símbolo aparece pronto na abertura e, no fim da sessão, o leque já aparece aberto e parado.

## [3.17.0] — 2026-11-23

**Passe por todos os cartões**
- Toda sessão traz cartões que você ainda não viu: um a cada três, junto com os que você errou ou precisa revisar. Antes, quem errava muitos cartões quase nunca chegava nos novos.
- A tela do baralho mostra por quantos cartões você já passou e quantos nunca viu. Quando você tiver passado por todos, aparece "✓ Você já passou por todos os cartões".
- Meus baralhos e a lista de temas de "Como estudar?" também mostram quantos cartões você nunca viu.
- Nova opção em "Como estudar?": **Só os que nunca vi**, para estudar apenas os cartões que ainda faltam.
- No fim da sessão, o app diz quantos cartões você ainda não viu.

## [3.16.0] — 2026-11-23

**Estudar sem meta: modo Livre**
- Em "Como estudar?", a nova opção **Livre** deixa estudar quanto quiser, sem meta de acertos nem de tempo.
- Toque em **Terminar** quando cansar. Com 5 respostas ou mais, a sessão conta como concluída: vale o dia da ofensiva e mostra o resultado. Com menos, o app pergunta se você quer sair sem concluir.
- O que você responde fica salvo na hora, mesmo saindo antes de terminar.

## [3.15.1] — 2026-11-23

**Cartões corrigidos não voltam mais ao texto antigo**
- Quem corrigia um cartão durante o estudo e, no fim da sessão, tocava em "Criar mais cartões com IA" perdia a correção ao salvar os cartões novos: o cartão voltava ao texto de antes. Agora a correção fica.
- O mesmo cuidado vale para colar uma lista, excluir e desfazer, e salvar Configurar baralho: o app sempre parte da versão salva do baralho.
- Cartões que já voltaram ao texto antigo não são recuperados. Corrija de novo ou restaure um backup feito antes.

## [3.15.0] — 2026-11-22

**Criar baralho a partir de PDF ou imagem**
- Em "Aprender" e em "Criar com IA", a opção agora se chama **PDF ou Imagem** e serve também para foto ou print de caderno, slide ou livro.
- A tela diz em uma frase o que fazer: copie a instrução, cole na IA e anexe lá o PDF ou a imagem. O arquivo vai para a IA, não para o Filidilo. O "Saiba mais" traz os detalhes: o Gemini e o ChatGPT pedem login para anexar, a opção Texto serve para quem não tem conta e dá para mandar o material em partes.
- Não precisa mais digitar o nome do material nem as páginas. A IA conta o que leu e pergunta que parte usar e quantos cartões criar.
- Com um arquivo, o campo "O que você quer aprender" fica opcional.
- Em "Criar com IA", **Mesma conversa** pede mais cartões do arquivo que você já mandou à IA, sem repetir os que o baralho tem e sem anexar de novo.
- Quando a IA responde com perguntas, "Criar com IA" mostra um aviso para responder lá, em vez de dar erro.

## [3.14.3] — 2026-11-22

**Aviso claro quando o link não abre**
- Quem abre um link que já expirou vê agora um aviso na tela, com o que aconteceu e o que fazer ("Peça a quem enviou um link novo"). Antes, a mensagem ficava no fim da lista de baralhos e quase ninguém via.
- O mesmo aviso aparece quando falta internet para abrir o link ou quando um arquivo compartilhado não abre.
- "Abrindo o baralho do link…" aparece no topo da tela.

## [3.14.2] — 2026-11-22

**Envio por link com o nome novo**

- O serviço que guarda os links de baralhos, cartões e desafios passou a se chamar Filidilo também. Nada muda para você: os links que você já mandou continuam abrindo.

## [3.14.1] — 2026-11-22

**Endereço novo: marcelobritonet.github.io/filidilo/**

### Mudou
- O app agora fica em https://marcelobritonet.github.io/filidilo/. O endereço antigo (`/tatino/`) leva sozinho ao novo, inclusive os links de baralho e de desafio já enviados.
- Seus baralhos, o progresso e as escolhas continuam no aparelho.
- Quem instalou o app na tela inicial pelo endereço antigo é levado ao novo na próxima abertura. Para voltar a abrir como app, sem a barra do navegador, instale de novo a partir do endereço novo.

## [3.14.0] — 2026-11-22

**O tatino. agora se chama Filidilo, de cara nova.**

### Novo
- **Nome novo:** Filidilo. Seus baralhos, o progresso e as escolhas continuam aqui, e o endereço é o mesmo. Na primeira vez que abrir o app depois da troca, um aviso lembra disso. Arquivos e links enviados com o nome antigo continuam abrindo.
- **Visual novo**, inspirado nas penas do pavão: azul no lugar do verde, o símbolo de uma pena com o olho do pavão, letras novas (Sora e Inter) e ícone novo na tela inicial. O tema escuro é a paleta Noite e o claro, a Dia.
- **Abertura:** na primeira vez que abre o app no dia, as penas se abrem em leque e se juntam no símbolo. Nas outras vezes, ou com "reduzir movimento" ligado, o símbolo aparece rápido. Um toque pula.
- **Ofensiva sem fogo:** a chama virou o olho da pena, que acende a cada dia, e um leque que abre com os dias seguidos (3 penas a partir de 7 dias, 5 a partir de 30). A folga virou uma pena guardada.

## [3.13.3] — 2026-11-21

**Questões de prova ficam com as alternativas originais, sem pistas da certa.**

### Corrigido
- Em "Já tenho as perguntas", o ChatGPT às vezes criava uma "outra forma" da alternativa certa, mais longa que as erradas (por exemplo, "Resíduos e materiais descartados pelos navios" no meio de "óleo" e "esgoto"), o que entregava a resposta. Agora a IA usa só as alternativas da questão, e o app descarta essa outra forma quando ela é mais longa que todas as erradas.
- A IA também não cria mais alternativas erradas a mais nessas questões.
- Questão sem gabarito não fica mais de fora: a IA resolve, marca a certa e explica.

## [3.13.2] — 2026-11-21

**Cartões da IA que não entregam a resposta na pergunta.**

### Corrigido
- Os cartões criados com IA às vezes traziam a resposta na própria pergunta: o termo pedido no enunciado, a palavra da lacuna repetida na frase, a sigla já por extenso. A instrução que você cola na IA agora pede para conferir cada cartão e reescrever a pergunta quando der para acertar sem saber o conteúdo.
- Em "Já tenho as perguntas", se uma pergunta sua entrega a resposta, a IA reescreve só a pergunta. A resposta continua com as suas palavras.
- "Corrigir cartão" também confere isso.

## [3.13.1] — 2026-11-21

**Questões de prova com alternativas viram cartão de escolha.**

### Corrigido
- Em "Já tenho as perguntas", questões com alternativas (A, B, C, D) às vezes viravam um cartão de pergunta e resposta com as alternativas e o "Questão 31 | …" no meio do texto. Agora viram cartão de "Escolha a alternativa correta": só a pergunta em cima e cada alternativa num botão. Se a IA errar o formato mesmo assim, o app arruma sozinho ao ler a resposta.
- Questões sem gabarito também entram: a IA marca a certa e explica por quê.
- Um cartão que já ficou assim pode ser consertado em "Corrigir cartão": o pedido para a IA agora transforma em cartão de escolha.

## [3.13.0] — 2026-11-21

**Ofensiva diária: um motivo para estudar todo dia, sem pressão.**

### Novo
- **Ofensiva**: conta os dias seguidos em que você terminou pelo menos uma sessão (sair pelo X não conta). O selo 🔥 com o número fica no topo de Meus baralhos.
- **Fio do dia**: enquanto falta a sessão de hoje, um fio no topo encolhe até a meia-noite e o cartão "Falta uma sessão hoje" mostra a semana, quanto tempo resta e o botão Estudar (abre o último baralho estudado). A partir das 21h, o fio e a chama piscam devagar (com "reduzir movimento", não piscam).
- **Hoje garantido**: ao terminar a primeira sessão do dia, o fim da sessão mostra "🔥 N dias · Hoje garantido", e em Meus baralhos o fio e o cartão somem e o selo fica verde com ✓.
- **Folgas** (até 2): cobrem um dia sem sessão, e a ofensiva continua. Você ganha uma ao criar um baralho, ao criar cartões com IA (uma por dia para cada um) e a cada 7 dias seguidos.

### Mudou
- A sequência das conquistas e das imagens de compartilhar passou a ser a da ofensiva (dias com sessão concluída). Na primeira vez, os dias em que você já tinha estudado contam.
- O backup leva a ofensiva e as folgas.

## [3.12.0] — 2026-11-21

**Você escolhe a ordem dos baralhos.**

### Novo
- Em Meus baralhos, toque em "Organizar" (acima da lista) e arraste cada baralho pela alça ⠿ para pôr na frente os que mais usa. "Pronto" fecha. A ordem fica guardada neste aparelho. Com teclado, a alça sobe e desce com as setas.
- Depois de organizar, baralho novo (criado, recebido ou duplicado) aparece no topo da lista. Quem nunca organizou continua vendo a lista em ordem alfabética.

## [3.11.2] — 2026-11-21

**O ícone do tatino. aparece na aba de todos os navegadores.**

### Corrigido
- O Safari e alguns leitores de link não usam ícone em SVG e mostravam uma letra ou um globo na aba. Agora o app também tem o ícone em PNG (16 e 32 px) e em `favicon.ico`, e o endereço dos ícones mudou para o navegador não reaproveitar o ícone antigo guardado.

## [3.11.1] — 2026-11-21

**O app reconhece quando a IA faz perguntas com exemplos.**

### Corrigido
- Quando a IA responde com perguntas em vez dos cartões, e cada pergunta termina com um exemplo entre parênteses ("Qual é o seu objetivo? (ex.: viajar, trabalho)"), o app mostrava erro de JSON. Agora mostra "A IA fez perguntas. Responda lá e cole aqui a resposta final."

## [3.11.0] — 2026-11-21

**Comemorar e compartilhar o estudo: imagem para WhatsApp e story, sequência de dias, conquistas e desafio com um cartão.**

### Novo
- **Comemoração no fim da sessão**: quando bate a meta, acerta 80% ou mais (com 10 respostas ou mais) ou ganha uma conquista, aparece confete (sem confete com "reduzir movimento") e o título comemora.
- **Compartilhar resultado**: no fim da sessão, uma imagem com a porcentagem de acerto, os acertos, o tempo e a sequência de dias, nos formatos Story (9:16) e Quadrado. A caixa "Mostrar o nome do baralho" tira o nome da imagem e do texto. No celular abre o Compartilhar (WhatsApp, Instagram…) com a imagem e o texto com o link do app; no computador, baixa a imagem e copia o texto. A imagem é desenhada no aparelho.
- **Sequência de dias**: "🔥 N dias" em Meus baralhos e no fim da sessão. Se ainda não estudou hoje, a sequência de ontem continua valendo.
- **Conquistas**: primeira sessão, primeira meta, 3/7/14/30/60/100 dias seguidos, 100/500/1.000/5.000 cartões respondidos e baralho dominado (5 cartões ou mais). Cada uma comemora uma vez; quem já estudava antes desta versão não recebe as que já tinha.
- **Desafiar amigos**: no Enviar de um cartão (no estudo e na lista), uma imagem com a pergunta, sem a resposta, e QR code. Junto vai só o cartão ou o baralho inteiro (sem o progresso). O link do desafio vale 7 dias, para durar mais que o story. Quem abre responde o cartão primeiro e depois escolhe se salva. Cartões de cálculo ficam de fora, porque sorteiam números a cada vez.
- **Sua semana**: de domingo a terça, Meus baralhos mostra os 7 dias da semana, quantos cartões foram respondidos e o botão "Compartilhar minha semana" (o selo de dias abre a qualquer hora).
- **Indicar o tatino.**: em Meus baralhos e em Aparência, uma imagem de convite com o link e o QR code do app.

## [3.10.4] — 2026-11-21

**Estatísticas mais limpas: aparelho de teste e versão certa em cada evento.**

### Melhorado
- Abrir o app com `?teste=1` no fim do endereço marca o aparelho como de teste: as estatísticas desse aparelho ficam marcadas para sair das contas, e o rodapé mostra "aparelho de teste". `?teste=0` desmarca.
- Cada evento das estatísticas leva a versão do app do momento em que aconteceu (antes ia a versão do momento do envio).

## [3.10.3] — 2026-11-21

**Os cartões criados pela IA aparecem numa tela própria para conferir.**

### Corrigido
- Depois de colar a resposta da IA (Aprender e Criar com IA), os cartões apareciam embaixo dos passos e era preciso rolar a tela para achá-los. Agora abre a tela "Confira os cartões", já no topo, com o botão de salvar preso no rodapé.
- O ← e o voltar do Android levam de volta aos passos sem perder os cartões lidos; "Ver N cartões lidos" reabre a conferência.
- Cartões com problema: a nova resposta da IA é colada ali mesmo, no campo abaixo de "Copiar pedido de correção".

## [3.10.2] — 2026-11-21

**Aviso para conferir os cartões nos níveis mais difíceis.**

### Melhorado
- Na conferência dos cartões criados pela IA (Aprender e Criar com IA), os níveis "expert" e "extremo" mostram: "Nesse nível a IA erra mais. Confira cada cartão e desmarque o que parecer errado. Se achar um erro depois, use “Corrigir cartão” durante o estudo."

## [3.10.1] — 2026-11-21

**A IA erra menos nos níveis altos.**

### Melhorado
- As instruções para a IA pedem para conferir que nenhuma alternativa errada também responde à pergunta, que cada lacuna tenha uma resposta certa clara e, nos níveis expert e extremo, só criar cálculo com alguma sutileza, nunca a aplicação direta de uma fórmula.
- No fim, a IA revisa cada cartão "como um professor que corrige prova" e corrige ou tira o que estiver errado, sem deixar dúvidas como "Espere" no texto.
- Fórmulas sempre com os dois `$`.

## [3.10.0] — 2026-11-21

**Arquivar baralho: terminou de estudar, tira da lista sem perder nada.**

### Novo
- Em Configurar baralho, "Arquivar baralho" (acima de "Excluir baralho"), com Desfazer no aviso. O baralho sai de Meus baralhos, mas os cartões e o progresso ficam guardados.
- Em Meus baralhos, os arquivados ficam numa linha discreta no fim, "Arquivados (N)", que abre uma lista compacta. Um baralho arquivado abre e estuda normalmente, e mostra "Baralho arquivado · Desarquivar".
- Arquivar vale só para este aparelho: ao enviar o baralho, quem recebe ganha ele na lista principal. O backup guarda quais estão arquivados.

## [3.9.1] — 2026-11-21

**O ChatGPT deixou de ser recusado na hora de colar a resposta.**

### Corrigido
- O Tatino recusava respostas do ChatGPT com "Não encontrei um JSON válido" quando o JSON vinha fora do bloco de código ou copiado pelo botão "Copiar" da mensagem. Agora ele conserta sozinho o que essa cópia estraga: `&#x20;` e outras entidades HTML, escapes de Markdown (`\_`, `\*`, `\[`), espaços especiais e invisíveis, barra simples de LaTeX (`\Delta`) e quebra de linha no meio de um texto. Uma resposta que já estava certa não muda.
- Resposta cortada no meio agora dá uma mensagem própria, que pede à IA o resto em outro bloco.

### Melhorado
- As instruções para a IA (Criar com IA, Já tenho as perguntas, Aprender e Corrigir cartão) ganharam a seção "Entrega": um único bloco de código JSON na conversa, sem Canvas nem arquivo, barras dobradas, sem entidades HTML, conferir o JSON antes de responder e dividir em blocos de até 25 cartões quando não couber.

## [3.9.0] — 2026-11-21

**Depois da primeira sessão, o app sugere o tema que ficou com poucos cartões.**

### Novo
- Num baralho criado em "Aprender", o fim da primeira sessão sugere o primeiro tema do plano que ainda tem poucos cartões (abaixo da média do baralho e menos de 8). O botão abre o Criar com IA já com esse tema. Nas sessões seguintes, volta a sugerir o tema em que você mais errou ou o objetivo do baralho.

## [3.8.3] — 2026-11-21

**Menos uma pergunta para quem já tem as perguntas.**

### Melhorado
- Em "Já tenho as perguntas", o passo 1 não pergunta mais "Quanto você já sabe sobre isso?". A IA só converte as suas perguntas, então o nível não mudava nada. Se quiser, defina o nível em "Editar", na conferência, ou depois, em Configurar baralho.

## [3.8.2] — 2026-11-21

**A folha de resultado com a cara certa.** A v3.8.1 saiu sem os estilos novos.

### Corrigido
- A pergunta na folha de resultado aparece num bloco discreto, separado da resposta, e a alça mostra o texto "Ver o cartão" / "Ver o resultado" num tamanho fácil de tocar.

## [3.8.1] — 2026-11-21

**A pergunta continua à vista.** Depois de responder, a folha de resultado cobria o cartão e não dava mais para ler a pergunta.

### Melhorado
- A pergunta aparece no topo da folha de resultado, junto com a resposta e a explicação (pergunta e resposta, alternativas, verdadeiro ou falso e cada etapa do cálculo; nas lacunas a frase completa já mostra a pergunta).
- A alça da folha ganhou texto ("Ver o cartão" / "Ver o resultado"), para ficar claro que dá para recolher e ver o cartão inteiro.

## [3.8.0] — 2026-11-21

**Leve o baralho com o progresso.** Quem estuda em mais de um aparelho pode enviar o baralho junto com o que já estudou.

### Novo
- Em Enviar baralho, a caixa "Incluir meu progresso" (desmarcada) leva junto o que você já estudou, por link ou por arquivo, para continuar noutro aparelho seu. Ela só aparece se algum cartão já foi estudado.
- Quem recebe vê "Trazer o progresso" (já marcado). O estado mais recente de cada cartão vence e nada é apagado, como no Restaurar backup. Vale também para "Importar como baralho separado".
- Se você já tem o baralho igual, o botão vira "Trazer o progresso".

## [3.7.1] — 2026-11-21

**Frases de completar reconhecidas.** Em "Já tenho as perguntas", a IA agora sabe que pode transformar uma frase de completar num cartão de lacunas.

### Corrigido
- A instrução de "Já tenho as perguntas" lista o tipo "lacunas" entre os tipos que a IA pode escolher. Antes ele só aparecia no formato da resposta.

## [3.7.0] — 2026-11-21

**Baralho novo com as suas perguntas.** Quem já tem perguntas e respostas prontas pode criar um baralho do zero com elas, sem passar por um baralho existente.

### Novo
- Em Novo baralho (tela Aprender), o passo 1 ganhou o seletor "Quero aprender" | "Já tenho as perguntas". Nesse modo: cole a lista em qualquer formato, dê um nome ao baralho se quiser, e a IA só formata, sem inventar. Ela também sugere título e objetivo.
- O nível é opcional nesse modo; dá para ajustar depois em Configurar baralho.
- Os itens que a IA não conseguiu converter aparecem na conferência como "ficaram de fora".

## [3.6.3] — 2026-11-21

**Temas novos não somem mais.** Depois de criar cartões com IA, a tela Configurar baralho abria com a lista de temas antiga, e "Salvar alterações" apagava os temas novos.

### Corrigido
- Configurar baralho mostra os temas e as contagens atualizados logo depois de criar cartões com IA, e "Salvar alterações" só fica ativo quando algo muda.
- Em "Já tenho as perguntas", o passo 2 não pede mais para mandar o PDF junto.
- Contagem de tema com um cartão: "1 cartão", não "1 cartões".

## [3.6.2] — 2026-11-21

**"Não sei" nas lacunas.** No nível fácil, as lacunas ganharam o botão "Não sei", como as alternativas.

### Corrigido
- Nas lacunas com alternativas, "Não sei" mostra a frase completa e conta como erro; o cartão volta mais tarde na sessão.

## [3.6.1] — 2026-11-21

**Sorteio mais justo.** A posição da alternativa certa já mudava a cada vez, mas nas lacunas algumas ordens saíam mais que outras.

### Corrigido
- Todo sorteio do app (ordem das alternativas, opções das lacunas, ordem dos cartões, valores dos cálculos) usa o mesmo embaralhamento, em que todas as ordens têm a mesma chance, e o gerador aleatório do navegador, mais uniforme que o comum.

## [3.6.0] — 2026-11-21

**Complete a frase.** Novo tipo de cartão com lacunas, como "A Terra gira em torno do ____." E, no estudo, dá para corrigir um cartão você mesmo, sem IA.

### Novo
- **Cartão de lacunas**: escreva `____` onde a palavra falta e a resposta de cada lacuna (com `/` para sinônimos, ex.: "Sol/astro-rei"). Nos níveis do zero a boas noções, você escolhe a palavra entre alternativas, uma lacuna por vez. Do bastante ao extremo, pensa na resposta e revela.
- A IA também cria cartões de lacunas (cerca de 10% no modo misto e também no modo teoria), e o editor de cartão ganhou o tipo "Lacunas".
- **Corrigir eu mesmo**: no estudo, "Corrigir cartão" abre o editor; ao salvar, você volta à sessão com o cartão já corrigido.

### Corrigido
- Ao receber um baralho igual ao que você já tem, o app mostra "Baralho recebido · Ele já está em Meus baralhos" com o botão "Abrir baralho", em vez de um resumo vazio.

## [3.5.1] — 2026-11-21

**A versão nova chega sozinha.** Quem já tinha o app aberto continuava na versão antiga até tocar em "Atualizar".

### Corrigido
- O app procura versão nova ao voltar para ele e a cada hora, sem precisar recarregar.
- Na tela inicial, a versão nova entra sozinha. Nas outras telas (sessão, editor…) aparece o aviso "Atualizar", para não recarregar no meio do uso.

## [3.5.0] — 2026-11-21

**Já tem as perguntas? Só falta formatar.** Quem já tem perguntas e respostas, em qualquer formato, pode colá-las em Criar com IA e pedir à IA que só as converta nos cartões do tatino, sem inventar conteúdo.

### Novo
- **Criar com IA → Já tenho as perguntas**: cole a lista ou o texto como estiver (numerada, "P:/R:", tabela etc.). A instrução pede à IA que mantenha as palavras originais e escolha o tipo de cartão.
- Itens que não encaixam em nenhum tipo, ou que não têm resposta, aparecem na confira como "ficaram de fora", em vez de virar cartão sem sentido.

### Mudou
- O fluxo "Criar do zero" continua igual. Colar a resposta, validar e salvar são os mesmos nos dois modos.

## [3.4.0] — 2026-11-19

**Envie por link ou QR code.** Enviar um baralho ou um cartão agora gera um link que vale 2 horas, com QR code para ler com a câmera de outro celular. Quem abre o link cai no tatino. com o resumo de sempre (adicionar, atualizar ou importar como baralho separado). Funciona no Android, no iPhone e no computador, com ou sem o app instalado.

### Novo
- **Enviar → link e QR code**: botões Compartilhar link (ou Copiar link no computador) e o horário em que o link deixa de valer.
- **Abrir link** (`…/tatino/?b=<código>`): baixa o baralho ou o cartão e mostra o resumo de importação. Link vencido avisa "Este link expirou".
- O conteúdo fica 2 horas num serviço do Cloudflare (pasta `worker/`) e some sozinho. Só quem tem o link abre; não há lista de links.

### Mudou
- **Enviar como arquivo** continua, embaixo do link, e é o caminho sem internet.

## [3.3.0] — 2026-11-16

**O app acompanha o seu ritmo.** Ao criar cartões com IA, o tatino olha o desempenho recente do baralho e sugere o nível dos próximos cartões: um degrau mais fácil se você está errando muito, um degrau acima se está acertando quase tudo e achando fácil.

### Novo
- **Sugestão de nível em Criar com IA**: "Vamos tentar algo mais fácil?" ou "Você está indo bem. Vamos nos aprofundar e subir de nível?", com o motivo (quantas respostas acertou nas últimas 40). Os cartões já saem no nível sugerido.
- Para voltar ao nível atual é só tocar no botão. Sem respostas suficientes (menos de 15), o app não sugere nada.

### Mudou
- Nada muda no estudo nem nos baralhos existentes. A sugestão só aparece ao criar cartões e pode ser desfeita.

## [3.2.0] — 2026-11-16

**Você diz quanto já sabe.** Ao aprender uma coisa nova, a pessoa escolhe o próprio nível antes de pedir a instrução, e a IA ajusta a dificuldade e o tom dos cartões.

### Novo
- **Quanto você já sabe sobre isso?** Seis opções, do zero ao extremo: "Não sei absolutamente nada. Vou começar do zero.", "Sei pouco. Sou iniciante.", "Tenho boas noções.", "Já sei bastante sobre o assunto.", "Nível expert. Quero me aperfeiçoar." e "Nível extremo. Provavelmente vou errar todas.". A instrução só sai depois de escolher uma.
- A instrução explica para a IA o que cada nível pede: do zero explica cada termo; boas noções pergunta o porquê e o como; expert vai a casos difíceis e pegadinhas de prova; extremo vai a casos-limite, sempre com resposta certa.

### Mudou
- Os níveis antigos (iniciante, intermediário e avançado) viraram: iniciante continua iniciante, intermediário vira "Boas noções" e avançado vira "Já sei bastante". Baralhos, backups e arquivos compartilhados antigos continuam abrindo.
- O nível é o que a pessoa escolheu, não o que a IA sugere.
- Em **Configurar baralho** e na revisão, o campo se chama "Quanto você já sabe".

## [3.1.0] — 2026-11-16

**Instale o tatino. na tela inicial.** Abre em tela cheia e funciona sem internet.

### Novo
- **Convite para instalar**: um cartão discreto em Meus baralhos, a partir da 2ª abertura e no máximo uma vez por semana. Dá para responder **Agora não** (volta depois de uma semana) ou **Não perguntar mais**.
- **Instalar o app** em **Aparência**, sempre disponível até o app estar instalado. No iPhone e em outros navegadores, mostra os passos para instalar pelo menu do navegador.

### Mudou
- Nada para quem já usa: baralhos, cartões e progresso continuam iguais.

## [3.0.0] — 2026-11-16

**Aprenda qualquer coisa.** Em **Meus baralhos**, diga o que quer aprender hoje e a IA monta o baralho inteiro: objetivo, nível, temas e os primeiros cartões. O baralho nasce configurado para o que você quer, não só com a lista de cartões.

**O que muda para quem já usava:** baralhos, cartões e progresso continuam iguais (nada se perde). Saiu o formulário de criar baralho à mão e a data da prova; o que já estava salvo com data da prova continua funcionando, só que a data não aparece mais.

### Novo
- **Aprender uma coisa nova hoje**: campo no topo de Meus baralhos (e o botão **Novo baralho** abre o mesmo fluxo). Você escreve o assunto, copia a instrução para a IA, cola a resposta e confere os cartões antes de criar. Dá para anexar um PDF ou um texto de aula.
- **Objetivo do baralho**: nível (iniciante, intermediário ou avançado), foco, o que evitar e uma frase de objetivo. Fica em **Configurar baralho**, onde dá para editar tudo.
- **Subir de nível**: quando você já domina 80% ou mais dos cartões de um baralho (pelo menos 10), a tela do baralho sugere cartões um nível acima.
- Fim de sessão com objetivo: "Quer avançar em …? A IA cria mais 15 cartões." quando não há um tema com mais erros.
- Sem internet, o fluxo Aprender avisa "Precisa de internet para falar com a IA." e não abre.
- Novo mote "Aprenda qualquer coisa" na descrição do app instalado, na página e no README.

### Mudou
- **Criar com IA** usa o objetivo e o nível do baralho e não repete o que ele já tem (o resumo do que já existe vai junto na instrução). Ao vir do fim de uma sessão, a IA recebe o tema em que você errou mais.
- Sem objetivo, o Criar com IA mostra um link discreto **Definir objetivo**.
- **Corrigir cartão com IA** leva o objetivo e o nível, para a correção não sair do recorte.
- A fonte padrão dos cartões criados pela IA é "Gerado por IA".

### Removido
- Criar baralho à mão (Meus baralhos → Novo baralho com disciplina, temas e data). O botão agora abre o fluxo com IA.
- Data da prova: o campo sumiu da criação de baralho e a instrução à IA não fala mais de datas.

## [2.4.0] — 2026-11-16

### Novo
- **Estatísticas de uso anônimas** (PostHog, servidor nos EUA): o app conta quais funções são usadas (estudo, respostas, Criar com IA, enviar, receber, backup etc.) para orientar as próximas melhorias. Sem cookies, sem nome ou e-mail e nunca o texto dos cartões. Uso sem internet é enviado depois. Dá para desligar em **Aparência → Enviar estatísticas de uso**.

### Mudou
- Rodapé: "seus cartões ficam neste aparelho".

## [2.3.0] — 2026-11-16

### Novo
- **Alternativas que mudam**: cartões de alternativas podem ter mais de 4 opções e uma segunda forma de dizer a resposta certa. Cada vez que o cartão aparece, o app mostra 4: uma das formas da certa e 3 erradas sorteadas. Assim não dá para decorar a "cara" da resposta. Cartões antigos, com 4 opções, continuam funcionando como antes.
- **Sem alternativas quando já domina**: um cartão de alternativas que você já domina aparece sem as opções. Você pensa na resposta, toca em Mostrar resposta e diz como foi.
- O Criar com IA e o Corrigir com IA já pedem o formato novo: 1 certa, 5 ou 6 erradas e outra forma da certa, sem deixar a certa maior ou mais detalhada que as erradas.
- No editor de cartão, campo "Outra forma de dizer a correta" e até 8 alternativas.
- **One Piece atualizado** no formato novo. Quem já tem o baralho recebe a atualização sozinho, com o progresso mantido; cartões que você editou não são trocados.

## [2.2.0] — 2026-11-16

### Novo
- **Ícone de enviar** à vista: no estudo, no canto superior direito de cada cartão (envia aquele cartão); na tela do baralho, ao lado do nome (envia o baralho inteiro). Os botões de Configurar baralho continuam.

### Corrigido
- One Piece: uma alternativa errada que citava algo de mais adiante na história foi trocada.

## [2.1.2] — 2026-11-16

### Removido
- Aviso "Recebeu um cartão ou baralho?…" em Meus baralhos. Receber pelo Compartilhar do Android continua funcionando.

## [2.1.1] — 2026-11-16

### Corrigido
- **One Piece sem spoilers**: o baralho foi revisado para ficar no começo da história (o East Blue), com o perfil de cada personagem e as regras do mundo, sem contar o que acontece depois. Saíram 35 cartões que entregavam a história, inclusive alternativas com nomes que só aparecem mais tarde; entraram cartões novos, e os três temas continuam com 49 cartões no total.
- Quem já tinha o baralho recebe a correção sozinho ao abrir o app. Os cartões que a pessoa criou e o progresso nos cartões que ficaram continuam.

## [2.1.0] — 2026-11-16

### Novo
- **Baralho de exemplo One Piece**, com 49 cartões em três temas: Tripulação do Going Merry, Lore e Marinha. Ele vem instalado em quem abre o app pela primeira vez e aparece uma única vez para quem já usava. Como qualquer baralho, dá para editar ou excluir, e ele não volta depois de excluído.

### Removido
- O baralho de exemplo antigo deixou de vir com o app. Quem já tinha continua com ele e com o progresso.

## [2.0.1] — 2026-11-16

### Mudou
- Exemplos dos campos do editor de cartão agora são genéricos ("O que é fotossíntese?", "Aula 4, p. 7").
- Documentação (README, planos e pendências) sem referências a um curso ou disciplina específicos.

## [2.0.0] — 2026-11-16

**Cada um monta o seu.** O tatino. deixa de ser o app de um baralho e passa a ser o lugar onde cada pessoa cria, envia e estuda os próprios baralhos, com uma interface bem mais simples.

**O que muda para quem já usava:** baralhos e progresso continuam iguais (nada se perde). Mudou o jeito de estudar (um botão **Estudar**, por tempo ou até acertar), as opções de resposta e onde ficam os cartões (em **Configurar baralho**). Saíram o Gemini direto (chave no app), reportar erro, as marcações de revisão e o "cai na prova".

A central de baralhos ficou como plano futuro em `docs/futuro/central/`.

### Novo
- **Novo baralho num passo só**: disciplina, temas (um por linha) e data da prova.
- **Enviar um cartão** pelo WhatsApp (Cartões → Enviar). Quem recebe escolhe em qual baralho guardar; temas de mesmo nome são aproveitados.
- **Enviar baralho** direto na tela do baralho.
- **Abrir a IA de sua escolha**: atalhos para Gemini, ChatGPT, Claude e Copilot, visíveis direto em Criar com IA e em Corrigir cartão.
- **Estudar pergunta como estudar**: ao tocar em Estudar, sobe uma folha "Como estudar?" com o **modo**, o **conteúdo** (se houver cálculo) e os **temas já marcados**; é preciso marcar pelo menos um tema. A última escolha fica lembrada por baralho. Tocar em **Começar** abre o estudo.
- **Modo "Até acertar"** (5, 10, 20 ou 30 acertos): o fio no topo **enche** a cada acerto e a sessão termina com "Meta atingida!".
- **Modo "Por tempo"** (5, 10, 15 ou 20 minutos): o fio no topo **encurta** até acabar; ao zerar, a sessão termina e mostra o resultado (com % de acerto).
- **Uma ordem só** para estudar, sem escolher entre "prova" e "revisão": primeiro os errados, depois os que vencem hoje (repetição espaçada), os nunca vistos, os difíceis e, por último, os acertados há mais tempo.
- **Incentivo a criar mais cartões** no fim de cada sessão (por tempo ou por acertos): "Que tal mais cartões?" sugere o tema em que você teve mais dificuldade e abre o Criar com IA já com esse assunto preenchido.
- **Corrigir cartão com IA**: na sessão ("Corrigir cartão" ou "Cartão errado? Corrigir" no resultado) e no editor ("Corrigir com IA"). O app monta o pedido com o cartão, a disciplina e o tema; você diz o que parece errado (opcional), cola na IA, cola a resposta de volta, compara **antes e depois** e salva. Na sessão, o cartão corrigido volta para ser respondido de novo.

### Mudou
- **Criar com IA** só por copiar e colar (Gemini, ChatGPT ou Claude), dentro do baralho, com textos curtos: Material → Peça à IA → Cole a resposta → Confira.
- Tela do baralho enxuta: progresso e **Estudar**. **Configurar baralho** reúne Cartões (Criar com IA, Ver e editar, Enviar baralho), nome, data da prova, temas, duplicar e excluir. Sai o cartão "Exercícios de cálculo" (virou Conteúdo = Cálculo).
- Rodapé discreto, com **Backup** e **Aparência** lado a lado.
- **Respostas mais claras**, uma por linha: **Acertei, foi fácil** · **Acertei, com dificuldade** · **Acertei no chute** · **Não sabia** · **Errei**. Em alternativas, V/F e cálculo o app já sabe se acertou: se acertou, aparecem só as três primeiras; se errou, só "Continuar".
- **"Não sei"** em V/F e alternativas, discreto, abaixo das opções: mostra a resposta certa e a explicação sem precisar chutar; conta como erro e o cartão volta na mesma sessão.
- **"Acertei no chute" não conta como acerto**: não soma na meta nem na % de acerto, aparece como "chute" no resultado, e o cartão volta mais tarde na mesma sessão.
- Cartões: lista com filtro por tema e, em cada cartão, Editar e Enviar.
- Backup sem a seção de reportes.

### Removido
- **Gemini direto** (chave do Gemini guardada no app), para não manter chave no aparelho. Fica o copiar e colar.
- Reportar erro e as marcações de revisão de conteúdo: agora cada pessoa edita o próprio cartão.
- **"Cai na prova"** nos temas: confundia mais do que ajudava. A instrução da IA não pede mais temas prioritários.

## [1.7.0] — 2026-11-15

Fase 2 · E5: Gemini direto — gerar cartões com um toque.

### Novo
- **Gemini direto** em "Criar com IA": com uma chave gratuita do Google AI Studio, ela escolhe o PDF no celular e toca em **Gerar com o Gemini**. O PDF vai junto, e o Gemini lê também imagens e fórmulas dos slides.
- **Correção automática**: se algum cartão vier com problema, o app pede a correção ao Gemini uma vez, na mesma conversa, e junta os cartões corrigidos à prévia.
- Configuração da chave dentro de "Criar com IA": passo a passo para criar a chave, **Salvar e testar** (confere a chave e escolhe o modelo Flash disponível), trocar ou remover.
- Mensagens claras para chave inválida, cota gratuita esgotada, sem internet e PDF grande demais (limite de 14 MB). O copiar e colar continua disponível.

### Segurança e privacidade
- A chave fica só no aparelho (armazenamento local do navegador), fora do backup, e vai no cabeçalho da chamada, nunca na URL.
- Aviso na tela: no plano gratuito, o Google pode usar o conteúdo enviado para melhorar os produtos dele.

## [1.6.1] — 2026-11-15

### Removido
- Botão **Abrir baralho recebido** (escolher o arquivo "(Tatino).txt" no seletor de arquivos) e o código dele. Receber um baralho agora é só pelo **Compartilhar → tatino.**, com o app instalado no celular.

## [1.6.0] — 2026-11-15

Abrir baralho recebido direto pelo Compartilhar do Android.

### Novo
- O **tatino.** aparece na lista do **Compartilhar** do Android (com o app instalado). No WhatsApp: segurar o arquivo `… (Tatino).txt` → Compartilhar → **tatino.** O app abre direto no resumo do baralho, com **Adicionar** ou **Atualizar**.
- Também aceita quando o conteúdo chega como texto em vez de arquivo.
- Dicas novas em Meus baralhos e em Compartilhar baralho explicando o caminho.

### Corrigido
- "1 cartões" no resumo de um baralho recebido.

## [1.5.0] — 2026-11-15

Fase 2 · E4: criar cartões com o Gemini; e sessão de estudo mais confortável.

### Novo
- **Criar com IA** (Meus baralhos, tela do baralho e Cartões): a partir de um PDF de aula, de um texto colado ou de um assunto. O app monta a instrução, ela cola no Gemini, cola a resposta de volta e confere a prévia antes de salvar.
- Instrução versionada com formato, regras (fidelidade ao material, página da fonte, tipos e proporções) e exemplos testados pelo validador do app.
- Leitura tolerante da resposta: texto em volta, bloco de código, vírgula sobrando e aspas curvas. Cada cartão é validado separadamente (cálculos sorteados 60 vezes). Os cartões com problema geram um **pedido de correção** pronto para colar no Gemini, e os corrigidos entram na mesma prévia.
- Temas reaproveitados do baralho de destino ou criados; destino pode ser um baralho novo ou um existente.
- **Pular** na sessão: o cartão vai para o fim da sessão sem contar como resposta (no último, a sessão termina). O resumo mostra os pulos.

### Mudou
- **Resultado em folha que sobe de baixo**, como a modal nativa do celular: resposta, explicação, fonte e as avaliações aparecem sem precisar rolar. A alça (ou um toque fora) recolhe a folha para ver o cartão inteiro.
- No cálculo, cada etapa abre a folha com a resolução e o botão "Próxima etapa"; as etapas feitas ficam resumidas no cartão, com a resolução recolhida.

## [1.4.0] — 2026-11-15

Nova identidade visual: **tatino.** — editorial, calma e genérica para qualquer disciplina.

### Novo
- **Marca e ícone do app** com o símbolo da ficha aberta (ícone normal, *maskable* do Android e do iPhone). Sai o ícone antigo com onda.
- **Aparência**: Usar tema do aparelho, Claro ou Escuro. A escolha fica salva no aparelho e é aplicada antes de a tela aparecer (sem piscar). A cor da barra do navegador acompanha o tema.
- **Versão no rodapé de todas as telas.**
- Ícones de linha da marca (Revisar, Entender, Praticar, Avançar) nos modos de estudo, na explicação e no fim da sessão.

### Mudou
- Tipografia: serifada (Georgia) só na marca, nos títulos e nas perguntas; sans-serif nos controles e textos. Perguntas com 26–30 px.
- Paleta papel/verde/coral no claro e grafite/marfim no escuro, com contraste AA conferido.
- Tela do baralho com uma ação principal ("Continuar estudando" ou "Começar uma sessão") e os modos como cartões de ação.
- Sessão: contador "4 de 20", "Reportar erro" depois das avaliações, explicação em destaque e textos de correção claros ("Resposta dentro da tolerância", "Ainda não: veja a resolução").
- Certo e errado não dependem só da cor: alternativas com ✓/✕ e borda diferente; marcações da revisão com texto.
- Emojis usados como ícones foram trocados por texto ou pelos ícones da marca.
- Foco visível pelo teclado e respeito a "reduzir movimento".

## [1.3.0] — 2026-11-15

Fase 2 · E3: compartilhar e atualizar baralhos.

### Novo
- **Compartilhar baralho** (Configurar baralho → 📤): envia um arquivo `… (Tatino).txt` com os cartões, sem o progresso, pelo WhatsApp, e-mail etc. No computador, o arquivo é baixado.
- **Abrir baralho recebido** (Meus baralhos → 📥): adiciona o baralho ou, se ele já existir, mostra o que muda antes de atualizar.
- **Atualização sem perder edições:** corrige os cartões que mudaram, acrescenta os novos, **mantém os cartões que ela editou** e não apaga nada. Nome, data da prova e progresso continuam os dela. Também dá para importar como baralho separado.
- Script `npm run exportar-baralho -- <id>` para gerar o arquivo de atualização de um baralho do repositório.
- Versão do app no rodapé e este changelog.

## [1.2.0] — 2026-11-15

Fase 2 · E2: editor de cartões.

### Novo
- Criar e editar cartões de **pergunta e resposta**, **verdadeiro ou falso** e **alternativas**, com prévia, explicação, fonte e avisos em português.
- "Salvar e criar outro" para escrever vários cartões seguidos.
- Excluir cartão com **Desfazer**.
- **Colar lista**: uma pergunta por linha, separada da resposta por `—`, `;`, tab ou ` - `.
- A tela "Revisar conteúdo" virou **Cartões**, com ✏️ para editar cada cartão.

### Corrigido
- Digitar rápido em várias alternativas podia perder o texto de uma delas.

## [1.1.0] — 2026-11-15

Fase 2 · E1: vários baralhos.

### Novo
- Tela **Meus baralhos**: o app passa a aceitar várias disciplinas.
- Configurar baralho: nome, data da prova, temas e "cai na prova"; duplicar e excluir com **Desfazer**.
- O botão voltar do Android volta uma tela por vez.
- O backup inclui os baralhos.

### Mudou
- O baralho que vinha no app deixa de ser fixo: é instalado uma vez e vira um baralho comum. **O progresso da fase 1 é mantido.**

## [1.0.0] — 2026-11-15

Fase 1: primeira versão publicada.

### Novo
- PWA instalável e **offline**: celular e computador, sem login.
- Um baralho de exemplo com 190 cartões, cada um com a fonte.
- **Modo prova** (20 cartões, começando pelos errados e pelos temas prioritários), **revisão espaçada** (FSRS) e **exercícios de cálculo** com números sorteados, correção com ±2% e resolução passo a passo.
- Reportar erro em qualquer cartão, revisão de conteúdo (✓/⚠/📝), backup e envio de reportes pelo WhatsApp.
- Publicação automática no GitHub Pages.

[2.4.0]: https://github.com/marcelobritonet/tatino/releases/tag/v2.4.0
[2.3.0]: https://github.com/marcelobritonet/tatino/releases/tag/v2.3.0
[2.2.0]: https://github.com/marcelobritonet/tatino/releases/tag/v2.2.0
[2.1.2]: https://github.com/marcelobritonet/tatino/releases/tag/v2.1.2
[2.1.1]: https://github.com/marcelobritonet/tatino/releases/tag/v2.1.1
[2.1.0]: https://github.com/marcelobritonet/tatino/releases/tag/v2.1.0
[2.0.1]: https://github.com/marcelobritonet/tatino/releases/tag/v2.0.1
[2.0.0]: https://github.com/marcelobritonet/tatino/releases/tag/v2.0.0
[1.7.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.7.0
[1.6.1]: https://github.com/marcelobritonet/tatino/releases/tag/v1.6.1
[1.6.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.6.0
[1.5.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.5.0
[1.4.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.4.0
[1.3.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.3.0
[1.2.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.2.0
[1.1.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.1.0
[1.0.0]: https://github.com/marcelobritonet/tatino/releases/tag/v1.0.0
