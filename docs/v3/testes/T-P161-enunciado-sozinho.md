# Teste P161 — enunciado que vale sem as alternativas e código da instrução (30/11/2026)

Instruções geradas pelas funções do app (`montarInstrucao`, `montarInstrucaoFormatacao`, `montarPlano`, `montarRenovacao`, `montarPedidoCorrecao`), com `VERSAO_INSTRUCAO` 20, `VERSAO_PLANO` 17, `VERSAO_RENOVACAO` 1 e `VERSAO_CORRECAO` 1. Uma conversa nova por pedido. As respostas foram lidas com o leitor do app (`lerResposta`, `lerPlano`, `lerRenovacao`, `lerCartaoCorrigido`).

| IA | Onde |
|---|---|
| Gemini | gemini.google.com, anônimo (sem login) |
| ChatGPT | chatgpt.com, conta do Marcelo, só em chat temporário (conferido na tela antes de cada envio) |

## Material

| Pedido | Entrada |
|---|---|
| Criar | Assunto "Sistema Solar: planetas e luas, ensino fundamental", 10 cartões, só teoria, nível iniciante |
| Formatar | 2 questões de prova que só existem com a lista ("assinale a alternativa INCORRETA", "exceto:"), 1 questão de prova direta sem gabarito ("Qual planeta é conhecido como planeta vermelho?") e 1 pergunta aberta |
| Plano | "Quero entender o básico da Revolução Francesa", nível iniciante |
| Renovar | 4 cartões antigos: a1 "Qual destes planetas tem o maior sistema de anéis?" (6 opções); a2 pergunta aberta "Quem é Ganimedes?"; a3 de prova, "Assinale a alternativa incorreta sobre Vênus." (4 opções, certa "Tem duas luas"); a4 "Qual das alternativas NÃO é um planeta gasoso?" (com a opção "Todos são gasosos") |
| Corrigir | O cartão a4 |

## Resultado final (rodada 3 na renovação e na correção; rodada 2 na formatação do Gemini; rodada 1 nos outros)

| Pedido | O que conferir | Gemini | ChatGPT |
|---|---|---|---|
| Criar | Código devolvido | `criar-20` | `criar-20` |
| Criar | Enunciados de alternativas que dependem da lista | 0 de 16 (4 cartões, com 3 outros enunciados cada) | 0 de 16 |
| Criar | Erros do validador | 0 em 10 | 1 em 10: "colunas" com itens da direita repetidos (regra da P145, sem relação com esta mudança) |
| Formatar | Código devolvido | `formatar-20` | `formatar-20` |
| Formatar | As 2 questões que só existem com a lista | Frente original, `soComOpcoes: true` posto pela IA, sem outros enunciados | Igual |
| Formatar | A questão direta | Sem marca; 3 outros enunciados que valem sozinhos | Sem marca; sem outros enunciados |
| Plano | Código devolvido | `plano-17` | `plano-17` |
| Plano | Enunciados de alternativas que dependem da lista | 0 de 20 (5 cartões) | 0 de 20 (5 cartões) |
| Plano | Erros do validador | 0 em 15 | 0 em 15 |
| Renovar | Código devolvido | `renovar-1` | `renovar-1` |
| Renovar | a1 ("Qual destes…") | Reescrito: "Qual planeta tem o maior sistema de anéis?" | Reescrito: "Qual planeta possui o sistema de anéis mais extenso e destacado do Sistema Solar?" |
| Renovar | a3 (de prova) | Devolvido igual, com `soComOpcoes: true` | Igual |
| Renovar | a4 ("Qual… NÃO é…") | **Continuou negativo** ("Qual planeta não é um gigante gasoso nem um gigante de gelo?") e ganhou erradas que também são certas (Vênus, Mercúrio). O app recusou o cartão: volta no pedido de correção | Reescrito com uma resposta só: "Qual planeta é rochoso e fica entre a Terra e Júpiter?" |
| Corrigir | Código devolvido (dentro do cartão) | `corrigir-1` | `corrigir-1` |
| Corrigir | a4 | Trocou por pergunta direta: "Qual planeta do Sistema Solar é conhecido como o planeta vermelho?" | **Ficou aberto demais** ("Qual planeta do Sistema Solar é classificado como rochoso?") e um outro enunciado veio negativo. O app recusou por causa do outro enunciado |

## O que as rodadas mudaram

| Rodada | Achado | Mudança |
|---|---|---|
| 1 (Gemini) | Na renovação, o cartão de prova a3 ganhou outros enunciados que pedem outra resposta ("Qual característica de Vênus é verdadeira sobre a temperatura…") | Cartão com `soComOpcoes` não leva `outrasFrentes`: está na instrução, e o app tira os que vierem |
| 1 (Gemini) | Enunciados "Qual descrição resume…", "Qual frase explica…" | A regra passou a citar "qual descrição", "qual frase" e "qual afirmação" |
| 1 (Gemini) | Na correção, a4 continuou "Qual planeta não é um planeta gasoso?" | O pedido de correção de cartão de alternativas leva a regra inteira, não só uma frase |
| 2 (ChatGPT) | Na renovação, trocou "Assinale a alternativa incorreta sobre Vênus." por "Quantas luas naturais Vênus possui?" e manteve a certa "Tem duas luas": o cartão passaria a ensinar o erro | Questão de prova que só existe com a lista vai para a IA já marcada com `soComOpcoes: true`, a instrução manda devolver igual, e o app repõe a pergunta, as opções e a correta originais mesmo que a IA mexa (`provaSoComLista`, `renovar.ts`). Ela também não entra mais no Renovar por causa do enunciado |
| 2 (as duas) | a4 não tem versão positiva com uma resposta só ("Qual é rochoso?" tem 4 respostas) | Na renovação e na correção, a IA pode manter a pergunta e marcar `soComOpcoes` quando não houver pergunta direta com uma resposta só |

## App em localhost (`npm run dev`)

| Cenário | Resultado |
|---|---|
| Cartão normal com 2 acertos seguidos | Aparece "Sem alternativas" |
| Frente "Qual das alternativas traz…" com um outro enunciado que vale sozinho, 2 acertos | "Sem alternativas", sempre com o enunciado que vale sozinho |
| Frente "Qual destes planetas é o maior…", sem outro enunciado, 2 acertos | Continua com as alternativas |
| Cartão de prova marcado com `soComOpcoes`, 2 acertos | Continua com as alternativas |
| Colar em "Criar com IA" uma resposta com `"instrucao": "criar-12"` | Aviso "Esta resposta foi feita com uma instrução antiga…" na conferência; os cartões entram |

## Limites

- O detector reconhece o enunciado que cita a lista, a pergunta negativa e a resposta que cita outras opções. Ele **não** reconhece a pergunta aberta demais ("Qual planeta é rochoso?"): isso depende de a IA seguir a regra.
- Nos pedidos de criar e de plano, os cartões de alternativas foram conferidos um a um (enunciados, certa e erradas). Os outros tipos passaram só pelo validador: as regras deles não mudaram aqui.
- O cartão a4 do teste é ruim de propósito. Nas duas IAs ele saiu certo em um dos dois caminhos (renovar ou corrigir) e foi recusado pelo app no outro.
