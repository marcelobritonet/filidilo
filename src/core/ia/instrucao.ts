// Harness "Criar com IA": monta a instrução que a estudante cola na IA.
// Versão da instrução: mude ao alterar regras, para comparar a qualidade entre versões (E6).
import type { Baralho, Cartao, Objetivo, Tema } from '../types'
import { infoNivel } from '../types'
import { jaCobertos } from './cobertos'
import { textoProporcaoExata, textoProporcaoPorcentagem } from './proporcao'
import { codigoInstrucao, regraCodigo, type TipoInstrucao } from './versoes'

export { VERSAO_INSTRUCAO } from './versoes'

export type Origem = 'arquivo' | 'texto' | 'tema'
export type Mistura = 'misto' | 'teoria' | 'calculo'

export interface PedidoIA {
  origem: Origem
  /** Texto colado (origem "texto"). */
  texto?: string
  /** Tema descrito (origem "tema"), ex.: "Leis de Newton, ensino médio". */
  assunto?: string
  quantidade: number
  mistura: Mistura
  /** Baralho de destino: os temas, o objetivo e os cartões dele entram na instrução. */
  baralho?: Pick<Baralho, 'titulo' | 'temas'> & Partial<Pick<Baralho, 'objetivo' | 'cartoes'>>
  /** Id do tema que a pessoa quer reforçar ("Que tal mais cartões?"). */
  temaPrioritario?: string
}

/** Quantos cartões vão em cada pedido, e o teto por resposta com arquivo (P165). */
export const CARTOES_POR_PEDIDO = 30

/** JSON sem recuo, um cartão por linha (P163): com recuo, a IA copia o formato e gasta uns 20% a mais da resposta em espaços. */
export function jsonCompacto(o: { cartoes: unknown[] } & Record<string, unknown>): string {
  const campos = Object.entries(o).map(([k, v]) =>
    k === 'cartoes' ? `"cartoes": [\n${o.cartoes.map((c) => JSON.stringify(c)).join(',\n')}\n]` : `${JSON.stringify(k)}: ${JSON.stringify(v)}`,
  )
  return `{\n${campos.join(',\n')}\n}`
}

export const REGRA_COMPACTO =
  '- JSON compacto, sem recuo: nada de espaços de alinhamento. Quebre a linha depois de cada cartão: cada cartão inteiro numa linha própria, como no exemplo. Nunca ponha todos os cartões numa linha só.'

/** Exemplos que vão dentro da instrução. Testados pelo validador (instrucao.test.ts). */
export const EXEMPLOS: { temas: Tema[]; cartoes: Cartao[] } = {
  temas: [
    { id: 'cinematica', nome: 'Cinemática' },
    { id: 'dinamica', nome: 'Dinâmica' },
  ],
  cartoes: [
    {
      id: 'c1', tipo: 'conceito', tema: 'cinematica',
      frente: 'O que é velocidade média?',
      verso: 'A razão entre o deslocamento e o intervalo de tempo: $v_m = \\Delta s / \\Delta t$.',
      outrasFrentes: [
        'Como se calcula a velocidade média de um móvel?',
        'Que conta dá a velocidade média de um carro entre dois pontos da estrada?',
        'Qual a definição de velocidade média na cinemática?',
      ],
      explicacao: 'Só contam as posições inicial e final, não o caminho percorrido. Tirar a média das velocidades de cada trecho só dá certo quando os tempos são iguais.',
      fonte: { apostila: 'Aula 2 - Cinemática', pagina: 4 },
    },
    {
      id: 'c2', tipo: 'vf', tema: 'dinamica',
      frente: 'Se a força resultante sobre um corpo é nula, ele está necessariamente parado.',
      resposta: false,
      explicacao: 'Ele também pode estar em movimento retilíneo uniforme (1ª lei de Newton). Resultante nula quer dizer velocidade constante, e parado é só um dos casos.',
      variantes: [
        { frente: 'Um corpo com força resultante nula pode estar em movimento retilíneo uniforme.', resposta: true },
        {
          frente: 'Para manter a velocidade constante, um corpo precisa de uma força resultante diferente de zero.',
          resposta: false,
          explicacao: 'Com resultante nula, o corpo mantém a velocidade que tem (1ª lei de Newton); força muda a velocidade.',
        },
        { frente: 'Um carro a 80 km/h constantes, em linha reta, tem força resultante nula.', resposta: true },
      ],
      fonte: { apostila: 'Aula 3 - Dinâmica', pagina: 2 },
    },
    {
      id: 'c3', tipo: 'associacao', tema: 'dinamica',
      frente: 'O que acontece com um corpo quando a força resultante sobre ele é nula?',
      outrasFrentes: [
        'Segundo a primeira lei de Newton, o que faz um corpo sem força resultante?',
        'Todas as forças sobre um carro se anulam. Como fica o movimento dele?',
        'Um disco desliza num gelo sem atrito nenhum. O que acontece com ele?',
      ],
      opcoes: [
        'Para aos poucos, até ficar em repouso', 'Acelera no sentido em que já se move', 'Mantém a velocidade, parado ou em linha reta',
        'Faz uma curva até perder a velocidade', 'Perde velocidade na proporção do peso', 'Ganha velocidade num ritmo constante',
        'Muda de direção a cada instante', 'Volta ao ponto de onde partiu', 'Fica parado, qualquer que seja o movimento',
        'Gira em torno do próprio eixo', 'Desacelera até a metade da velocidade', 'Oscila para a frente e para trás', 'Ganha velocidade até um limite',
      ],
      correta: 2,
      outrasFormas: ['Segue com velocidade constante, ou parado', 'Conserva o repouso ou o movimento uniforme'],
      explicacao: 'É a primeira lei de Newton, a da inércia. Parece que o corpo pararia sozinho porque, no dia a dia, o atrito é uma força que quase sempre está lá.',
      fonte: { apostila: 'Aula 3 - Dinâmica', pagina: 5 },
    },
    {
      id: 'c4', tipo: 'calculo', tema: 'dinamica',
      titulo: 'Segunda lei de Newton',
      enunciado: 'Um bloco de {m} kg recebe uma força resultante de {F} N. Calcule a aceleração e a velocidade após {t} s, partindo do repouso.',
      parametros: {
        m: { min: 2, max: 20, passo: 1, unidade: 'kg' },
        F: { min: 10, max: 200, passo: 5, unidade: 'N' },
        t: { min: 2, max: 10, passo: 1, unidade: 's' },
      },
      etapas: [
        {
          nome: 'a', pergunta: 'Aceleração', expr: 'F/m', unidade: 'm/s²', casas: 2,
          resolucao: ['F = m·a → a = F/m', 'a = {F}/{m} = **{a:2} m/s²**'],
        },
        {
          pergunta: 'Velocidade após {t} s', expr: 'a*t', unidade: 'm/s', casas: 2,
          resolucao: ['v = v₀ + a·t, com v₀ = 0', 'v = {a:2}·{t} = **{resultado:2} m/s**'],
        },
        {
          pergunta: 'A aceleração é maior que 10 m/s²?', expr: 'se(a > 10, 0, 1)', opcoes: ['Sim', 'Não'],
          resolucao: ['a = {a:2} m/s²'],
        },
      ],
      fonte: { apostila: 'Aula 3 - Dinâmica', pagina: 7 },
    },
    {
      id: 'c5', tipo: 'colunas', tema: 'dinamica',
      frente: 'Ligue cada grandeza à sua unidade no SI',
      outrasFrentes: ['Associe cada grandeza física à unidade usada no SI', 'Qual unidade do SI mede cada grandeza?', 'Combine a grandeza com a unidade em que ela é medida no SI'],
      pares: [
        { esquerda: 'Força', direita: 'newton (N)' },
        { esquerda: 'Energia', direita: 'joule (J)' },
        { esquerda: 'Potência', direita: 'watt (W)' },
        { esquerda: 'Pressão', direita: 'pascal (Pa)' },
        { esquerda: 'Massa', direita: 'quilograma (kg)' },
        { esquerda: 'Tempo', direita: 'segundo (s)' },
      ],
      fonte: { apostila: 'Aula 3 - Dinâmica', pagina: 5 },
    },
  ],
}

/** Proporção dos tipos (P141): números exatos com a quantidade conhecida; porcentagens com teto quando a IA pergunta a quantidade. */
export function textoProporcao(mistura: Mistura, quantidade?: number): string {
  if (mistura === 'calculo') return 'Crie só cartões do tipo "calculo", cobrindo as fórmulas e os tipos de problema do material.'
  const comContas = mistura === 'misto'
  const texto = quantidade ? textoProporcaoExata(quantidade, comContas) : textoProporcaoPorcentagem(comContas)
  return comContas ? texto : `${texto} Não crie "calculo".`
}

export const REGRA_COLUNAS = `- "colunas" (ligar colunas): "frente" (o comando, ex.: "Ligue cada país à sua capital"), "outrasFrentes" (3 ou 4 outros jeitos de dar o mesmo comando) e "pares" (de 6 a 8 { "esquerda": "...", "direita": "..." }; só 4 ou 5 quando o grupo que o comando cita só tem isso). Use para coisas que formam pares: termo e definição, autor e obra, causa e efeito, país e capital. Textos curtos, até 8 palavras. Os itens da esquerda são todos do mesmo tipo (só países, só autores; nunca uma mistura de estrela, cometa e planeta anão sob um nome genérico como "objeto" ou "fenômeno"), os da direita também, e nenhum item se repete. O app mostra 4 pares de cada vez, sorteados, e qualquer combinação de 4 precisa ter uma resposta só. Por isso, cada item da direita vale só para o seu par:
  - Use o traço que só aquele item tem, nunca uma descrição que sirva para outro da esquerda ("Gira em torno de uma estrela" serve para todo planeta; "Tem o maior sistema de anéis" serve só para Saturno). Dois livros do mesmo autor não entram no mesmo cartão, nem duas luas do mesmo planeta num cartão que liga lua e planeta: dois itens da direita que descrevem a mesma coisa com outras palavras contam como repetidos.
  - Os itens da esquerda não se sobrepõem: nenhum é parte do outro nem do mesmo acontecimento (Magalhães e Elcano, da mesma viagem; "Coroa portuguesa" e "Armada de Vasco da Gama").
  - Quando dois itens da esquerda são parecidos (as duas luas de Marte, dois asteroides do mesmo cinturão), a direita de cada um diz o que o outro não tem ("A maior e mais interna", "A menor e mais externa").
  - Todo item da esquerda pertence ao grupo que o comando cita, e o comando não promete mais do que os itens são. Se o grupo é pequeno (os 4 satélites galileanos), crie só os pares dele, mesmo que fiquem 4, ou use um comando mais amplo ("Ligue cada lua ao seu traço"): nunca complete com itens de fora do grupo (Fobos entre os galileanos). Grupo com menos de 4 itens (as 2 luas de Marte) não vira "colunas": use alternativas ou V/F.
  - Antes de responder, leia cada item da direita com cada item da esquerda: se combinar com mais de um, troque o item ou tire o par.`

export const REGRA_CONCEITO_VF = `- "conceito": "frente" (pergunta), "verso" (resposta) e "outrasFrentes" (3 ou 4 outros enunciados da mesma pergunta; veja "Variações").
- "vf": "frente" (afirmação), "resposta" (true ou false) e "variantes" (3 ou 4 outras afirmações sobre o mesmo fato, cada uma { "frente", "resposta", "explicacao" }). Misture verdadeiras e falsas: pelo menos uma variante com a resposta oposta à da principal. Toda afirmação falsa, a principal ou uma variante, precisa de "explicacao" dizendo o que está errado.`

export const REGRA_ASSOCIACAO = `- "associacao": "frente" (pergunta que se responde sem ver as opções; veja "Enunciado que vale sem as alternativas"), "outrasFrentes" (3 ou 4 outros enunciados da mesma pergunta, com a mesma exigência), "opcoes" (1 certa e até 12 erradas plausíveis, sem repetir), "correta" (índice da certa, começando em 0) e "outrasFormas" (lista com até 2 outras formas de dizer a resposta certa, com palavras diferentes e o mesmo sentido; pode ficar vazia). Crie só erradas boas: da mesma categoria da certa e que alguém que estuda poderia escolher. Se o assunto não tiver 12 assim (ex.: as 6 peças do xadrez), crie as que houver, no mínimo 5: é melhor 6 erradas boas que 12 com itens fracos ou de outra categoria (luas numa pergunta sobre planetas, grupos de outra época). A certa tem de 1 a 3 formas: a principal e, só quando houver uma boa, até 2 outras. Cada outra forma tem o tamanho da certa e só diz o mesmo de outro jeito ("Mantém a velocidade" → "Segue com velocidade constante"): nunca acrescente descrição ("Júpiter, o gigante gasoso"). As formas da certa têm a mesma construção das erradas: mesma classe de palavra, mesmo tempo verbal, mesmo começo (se as erradas começam com um verbo no gerúndio, como "Atravessando…", as formas da certa também; se as erradas não têm artigo nem símbolo entre parênteses, as formas também não têm). Quem não sabe a resposta não pode achá-la pelo jeito da frase. Resposta que é um nome (de pessoa, grupo, lugar, planeta, obra, lei, batalha, documento) não tem outra forma: deixe "outrasFormas" vazio. Inventar uma entrega a resposta: "Grupo jacobino" entre "Girondinos", "Bonapartistas"…; "Confronto de Waterloo" entre "Batalha de Austerlitz", "Batalha de Jena"…; "O planeta onde vivemos" entre "Marte", "Vênus"… Nas outras respostas, confira cada forma: ponha-a no lugar da certa, junto com 3 erradas, e veja se ela começa diferente, tem mais palavras ou outro número (singular ou plural). Se destoar, tire-a: uma forma só é melhor que uma que destoa. O app mostra 4 de cada vez (uma das formas da certa e 3 erradas sorteadas), então nenhuma errada pode ser obviamente absurda e nenhuma forma da certa pode ser maior nem mais detalhada que as erradas. Varie a posição da correta. Confira cada errada: nenhuma pode também responder à pergunta, nem num caso particular.`

/** Regras de cada tipo de cartão. Usadas pela instrução de cartões e pela de planejamento (plano.ts). `fonte` é o trecho JSON da fonte. */
export function regrasTipos(fonte: string, explicacaoLonga = true): string {
  return `Cada cartão tem "id" (curto e único, ex.: "c1"), "tipo", "tema" (o id de um tema), "explicacao" (${explicacaoLonga ? 'veja "Explicação"' : 'curta, opcional'}) e ${fonte}. Por tipo:
${REGRA_CONCEITO_VF}
- Nunca ponha alternativas (A, B, C…) dentro de "frente" ou "verso": pergunta com alternativas é sempre "associacao", com cada alternativa em "opcoes". Questão que já vem com alternativas (de prova, de lista) é a exceção à regra abaixo: use só as alternativas dela, sem criar erradas novas, e sem "outrasFormas". Ela pode ganhar "outrasFrentes", e leva "soComOpcoes": true quando o enunciado dela só faz sentido com a lista (veja "Enunciado que vale sem as alternativas").
${REGRA_ASSOCIACAO}
- "lacunas": "frente" com ____ no lugar de cada palavra a completar (ex.: "A Terra gira em torno do ____.") e "respostas", uma por lacuna, na ordem. Use "/" para sinônimos aceitos ("Sol/astro-rei"). A frase precisa fazer sentido completa. Cada lacuna precisa ter uma resposta certa clara (mais os sinônimos); se várias palavras diferentes completassem bem, reescreva a frase.
${REGRA_COLUNAS}
- "calculo": exercício com números sorteados. A conta precisa combinar com o nível: nos níveis "expert" e "extremo", só crie cálculo com uma sutileza (caso-limite, hipótese que falha, armadilha comum), nunca a aplicação direta de uma fórmula. Campos:
  - "titulo" e "enunciado"; no enunciado, {nome} mostra o valor sorteado.
  - "parametros": { "nome": { "min": n, "max": n, "passo": n, "unidade": "..." } }. Escolha faixas realistas.
  - "derivados" (opcional): { "nome": "expressão" }, valores intermediários.
  - "condicao" (opcional): expressão que precisa dar verdadeira; senão o app sorteia de novo.
  - "etapas": lista de passos. Cada um com "pergunta", "expr" (a conta da resposta), "unidade", "casas" (casas decimais) e "resolucao" (lista de linhas explicando o passo). "nome" guarda o resultado para as etapas seguintes. Etapa de escolha: "opcoes" (lista) e uma "expr" que devolve o índice da opção certa.
  - Expressões: números com ponto (1.5, 1e-5), + - * / ^, parênteses, comparações (< > <= >= == !=) e as funções sqrt, abs, sin, cos, tan (radianos), sind, cosd, tand (graus), asin, log10, ln, exp, min, max, round(x, casas), floor, ceil, se(condição, valor_se_sim, valor_se_não), além de pi e e. Sem outras funções, sem texto e sem unidades dentro da expressão.
  - Nos textos, {nome:2} mostra o valor com 2 casas e {resultado} é a resposta da última etapa.

${regraVariacoes()}`
}

/** Por que e como variar enunciados e respostas: a pessoa vê o mesmo cartão muitas vezes. */
export function regraVariacoes(): string {
  return `## Variações
A pessoa vê o mesmo cartão muitas vezes. Para ela estudar o conteúdo, e não decorar a tela (lembrar das erradas e chutar a que sobrou), a cada vez o app sorteia um enunciado, uma forma da certa e 3 das erradas. Por isso:
- Cada enunciado de "outrasFrentes" pergunta exatamente o mesmo fato, com a mesma resposta certa (leia cada um com a resposta: ela precisa servir sem ajuste), por outro caminho: outro ponto de partida, um exemplo ou uma situação concreta, a definição no lugar do nome, a consequência no lugar da causa. Trocar uma palavra por sinônimo não vale.
- Cada enunciado, sozinho, funciona com todas as formas da certa e todas as erradas: nenhuma errada pode virar certa em outro enunciado, e nenhum enunciado pode entregar uma forma da certa.
- As erradas são do mesmo tipo e do mesmo tamanho da certa (se a certa é o nome de uma lei, as erradas são nomes de leis) e cobrem as confusões comuns de quem está estudando.
- As "variantes" do V/F falam do mesmo fato por ângulos diferentes; cada uma é verdadeira ou falsa por si, sem depender da principal.`
}

/** Uma resposta, um fato (P142): resposta longa ou com várias partes deixa a pessoa sem saber se acertou. Não vale para as perguntas da própria pessoa. */
export function regraRespostaCurta(): string {
  return `## Uma resposta, um fato
A pessoa precisa saber, sem dúvida, se acertou. Por isso:
- Cada cartão pergunta uma coisa só e tem uma resposta só.
- Resposta de "conceito": no máximo 15 palavras, sem lista e sem "e também". Se a resposta tem partes (uma lista, etapas, características, causas), crie um cartão para cada parte, ou use "colunas" quando as partes formam pares.
- Nunca peça "Cite os 5…", "Quais são as características…" ou "Explique…": pergunte por uma parte de cada vez.
- Alternativas de "associacao": no máximo 12 palavras cada, todas mais ou menos do mesmo tamanho.`
}

/** Explicação que ensina (P166): diz o porquê, sem virar um texto longo na tela. Não vai na formatação das perguntas da própria pessoa. */
export function regraExplicacao(): string {
  return `## Explicação
A pessoa lê a "explicacao" depois de responder. Ela serve para entender o porquê, principalmente quando errou:
- Duas frases, de 20 a 30 palavras no total. A primeira diz por que a resposta é essa. A segunda acrescenta algo que ajuda a entender ou a lembrar: a causa, a consequência, como funciona, um exemplo ou de onde vem o nome.
- Não repita a pergunta nem a resposta com outras palavras. Para "Qual câmara do coração tem a parede mais grossa?", fraco: "O ventrículo esquerdo é a câmara de parede mais grossa." Bom: "Ele empurra o sangue para o corpo todo e precisa de mais força. O ventrículo direito só manda sangue aos pulmões, que ficam ao lado."
- Só cite uma confusão quando muita gente erra isso de verdade, e diga qual é a diferença. Na maioria dos cartões não há o que citar: não invente confusão e não termine vários cartões com a mesma fórmula ("Não confunda com…", "Confusão comum é…").
- Todo cartão de "conceito", "vf", "associacao" e "lacunas" tem "explicacao". "colunas" e "calculo" ficam sem: os pares e a "resolucao" já explicam.`
}

/** O enunciado não pode entregar a resposta. Vai nas instruções de cartões, de formatação e de plano. */
export function regraNaoEntregar(): string {
  return `## Não entregue a resposta
O que a pessoa vê antes de responder ("frente", cada enunciado de "outrasFrentes", cada afirmação de "variantes", "titulo", "enunciado", a "pergunta" de cada etapa e as "opcoes") não pode trazer a resposta: nem ela inteira, nem parte dela, nem sinônimo, palavra da mesma família, sigla por extenso, tradução literal ou outra pista que a deixe óbvia. Erros comuns, por tipo:
- "conceito": a pergunta já traz o termo pedido. Errado: "O que é a fotossíntese, processo em que a planta faz fotossíntese com luz?". Certo: "Como se chama o processo em que a planta usa luz para produzir glicose?" Se a resposta é um nome (de lei, teorema, processo, obra), a pergunta descreve a ideia, sem citar nenhuma palavra do nome. Errado: "Qual o nome do teorema de Pitágoras?". Certo: "Como se chama o teorema segundo o qual, no triângulo retângulo, $a^2 = b^2 + c^2$?"
- "associacao": a certa (em qualquer das suas formas) é a única que repete palavras de algum enunciado, ou é a mais longa e detalhada. Todas as opções precisam parecer igualmente possíveis para quem não sabe.
- "lacunas": a palavra da lacuna (ou da mesma família) aparece em outro ponto da frase ou numa outra lacuna. Errado: "O ____ bombeia o sangue; o coração tem quatro cavidades." com resposta "coração".
- "vf": nada de pista como "(falso)", e não use "sempre", "nunca" ou "apenas" só nas afirmações falsas.
- "colunas": um item da esquerda repete palavras do seu par da direita ("Lei da inércia" → "inércia dos corpos").
- "calculo": o enunciado e as perguntas das etapas não trazem o valor que a etapa pede.
Teste cada cartão: leia só o que a pessoa vê antes de responder e pergunte "dá para acertar sem saber o conteúdo?". Se der, reescreva a pergunta.`
}

/**
 * O enunciado de alternativas precisa valer sem elas (P161): depois de 2 acertos seguidos o app esconde as opções.
 * Vai em todas as instruções que criam ou mexem em cartões de alternativas.
 * `existentes`: renovação e correção de cartões que a pessoa já tem; aí o cartão que não tem conserto fica com as alternativas.
 */
export function regraEnunciadoSozinho(existentes = false): string {
  const fora = existentes
    ? 'Vale o mesmo para o cartão que já existe e cujo fato só dá para perguntar com a lista, porque pelo lado positivo haveria várias respostas certas ("Qual NÃO é um gás nobre?" viraria "Qual é um gás nobre?"): mantenha a "frente" como está, ponha "soComOpcoes": true e não crie "outrasFrentes". Use isso só quando não houver pergunta direta com uma resposta só.'
    : 'Fora dessa exceção, não use "soComOpcoes".'
  return `## Enunciado que vale sem as alternativas
Quando a pessoa acerta um cartão de "associacao" duas vezes seguidas, o app passa a mostrar só o enunciado, SEM as opções: ela pensa na resposta, toca em "Mostrar resposta" e confere com a certa. Por isso, cada enunciado de "associacao" (a "frente" e cada um de "outrasFrentes") é uma pergunta completa, que quem sabe o conteúdo responde de cabeça, com uma resposta só:
- Não cite a lista. Nada de "qual das alternativas", "qual das opções", "qual destes", "qual dos seguintes", "a seguir", "abaixo", "assinale", "marque" nem "é correto afirmar", e nada de "qual descrição", "qual frase" ou "qual afirmação" (pergunte direto). Errado: "Qual das alternativas descreve a mitose?", "Qual frase resume a mitose?". Certo: "O que acontece com a célula na mitose?". Errado: "Qual destes planetas é o maior do Sistema Solar?". Certo: "Qual é o maior planeta do Sistema Solar?"
- Não pergunte pelo que NÃO é, pela exceção, pela incorreta ou pela falsa ("Qual NÃO é um gás nobre?", "Todos são mamíferos, exceto:"): sem a lista, a resposta pode ser qualquer coisa. Pergunte o fato pelo lado positivo, ou use "vf".
- Não deixe a pergunta tão aberta que só a lista feche a resposta. Errado: "Qual é uma característica dos mamíferos?" (há várias). Certo: "Como os mamíferos alimentam os filhotes recém-nascidos?"
- A resposta certa também vale sozinha: nunca "Todas as anteriores", "Nenhuma das anteriores", "A e B" ou "As duas primeiras".
Teste cada enunciado: cubra as opções e responda de cabeça. Se a resposta que vem é a certa (com estas ou com outras palavras), está bom. Se vier "depende", "de qual lista?" ou mais de uma resposta possível, reescreva o enunciado.
Exceção: questão que já vem com alternativas (de prova, de lista). A "frente" fica com as palavras originais; se ela só fizer sentido com a lista ("Assinale a alternativa incorreta", "Qual das opções…", "exceto"), ponha "soComOpcoes": true no cartão, e o app nunca esconde as alternativas dele. Cartão com "soComOpcoes": true não leva "outrasFrentes": outro enunciado acabaria pedindo outra resposta. Se a "frente" original já vale sem a lista, não marque nada, e os "outrasFrentes" que você criar seguem a regra acima. ${fora}`
}

/** Regras de formato do texto (LaTeX, negrito) e de entrega do JSON. Usadas pelas instruções de cartões e de plano. */
export function regrasTextoJson(): string {
  return `- Fórmulas podem ir entre $...$ em LaTeX, sempre com os dois $. **Negrito** com dois asteriscos é permitido. Nada de HTML.
- Antes de responder, revise cada cartão como um professor que corrige prova: a resposta marcada está certa? A pergunta parte de uma premissa possível? O enunciado entrega a resposta? O enunciado de "associacao" se responde sem ver as opções? Se achar erro, corrija o cartão ou tire-o. Nunca deixe no texto dúvidas ou correções ("Espere", "vamos corrigir").

## Entrega
${regraEntrega()}
${REGRA_COMPACTO}
- Antes de responder, confira se o JSON abre num parser.
- Se não couber numa resposta só, divida em blocos de até 15 cartões, cada bloco um JSON completo no mesmo formato (com "instrucao", "temas" e "cartoes"). Avise no fim que há mais blocos.`
}

/** Como entregar o JSON: bloco único na conversa, escapes certos. Também vai no pedido de correção e no Corrigir cartão. */
export function regraEntrega(): string {
  return `- Um único bloco de código JSON, escrito na conversa. Nada de Canvas, arquivo para download, tabela ou texto formatado fora do bloco.
- JSON válido: aspas duplas, sem vírgula sobrando, sem comentários.
- Dentro dos textos: barra invertida sempre dobrada (\\\\Delta, \\\\frac), aspas internas como \\", quebra de linha como \\n e nenhuma entidade HTML (&#x20;, &nbsp;).`
}

/** Material: arquivo anexado na IA (PDF ou imagens), texto colado ou assunto. */
export function origemTexto(p: Pick<PedidoIA, 'origem' | 'texto' | 'assunto'>): string {
  if (p.origem === 'arquivo') {
    // Nome e páginas não são pedidos no app: a IA lê o nome do arquivo e pergunta o recorte.
    return `Use como material os arquivos que eu anexar nesta conversa: PDF ou imagens (fotos, prints). Leia também o que estiver em figuras, tabelas, fórmulas e texto escrito à mão.

## Antes de criar os cartões
1. Se ainda não houver arquivo anexado nesta conversa, peça numa frase curta que eu anexe o PDF ou as imagens (pelo botão + ou pelo clipe 📎) e espere. Não crie cartões sem o material.
2. Com o material em mãos, responda numa mensagem curta, sem JSON: o que você leu (quantas páginas ou imagens e o assunto, em poucas palavras) e se alguma parte ficou ilegível. Na mesma mensagem, pergunte "Quer usar o material todo ou só algumas páginas?" e "Quantos cartões você quer? Sugiro N." (N entre 10 e ${CARTOES_POR_PEDIDO}, conforme o tamanho do material). Espere a resposta.
3. Se eu já tiver respondido a alguma dessas perguntas, não pergunte de novo.`
  }
  if (p.origem === 'texto') return `Use como material o texto abaixo, entre as linhas ===.\n===\n${(p.texto ?? '').trim()}\n===`
  return `Não há material anexado. Crie os cartões sobre: "${(p.assunto ?? '').trim()}". Use conhecimento consolidado e correto; prefira o que é ensinado em cursos regulares.`
}

/** Quantidade quando o material é arquivo: a IA pergunta e respeita o limite por resposta. */
export function quantidadeArquivo(): string {
  return `Crie a quantidade de cartões que eu pedir, no máximo ${CARTOES_POR_PEDIDO} por resposta. Se eu pedir mais de ${CARTOES_POR_PEDIDO}, entregue ${CARTOES_POR_PEDIDO} e avise que posso pedir o resto nesta mesma conversa.`
}

/** Campo "fonte" do exemplo de cartão, conforme o material. */
export function fonteDe(origem: Origem | undefined): string {
  if (origem === 'arquivo') return '"fonte": { "apostila": "nome do arquivo, sem a extensão", "pagina": número da página ou da imagem }'
  if (origem === 'texto') return '"fonte": { "apostila": "Texto colado" }'
  return '"fonte": { "apostila": "Gerado por IA" }'
}

/** Regra da página de origem do cartão, só quando o material é arquivo. */
export function regraPagina(origem: Origem | undefined): string {
  return origem === 'arquivo' ? '- Em "fonte.pagina", ponha a página do PDF (ou o número da imagem, na ordem em que vieram) de onde saiu o cartão.\n' : ''
}

function temasTexto(p: PedidoIA): string {
  const temas = p.baralho?.temas ?? []
  if (!temas.length) return 'Crie de 2 a 8 temas que organizem o material (id em minúsculas, sem acento, com hífens).'
  const linhas = temas.map(
    (t) => `- "${t.id}": ${t.nome}${t.descricao ? ` — ${t.descricao}` : ''}${t.id === p.temaPrioritario ? ' (prioridade: crie mais cartões deste tema)' : ''}`,
  )
  return `O baralho "${p.baralho!.titulo}" já tem estes temas; reaproveite-os quando couber (use o mesmo "id") e crie novos só se precisar:\n${linhas.join('\n')}`
}

/** Seção do objetivo do baralho; vazia quando o baralho não tem objetivo. */
function objetivoTexto(obj?: Objetivo): string {
  if (!obj) return ''
  const linhas: string[] = []
  const resumo = obj.resumo || obj.pedido
  if (resumo) linhas.push(`Objetivo: ${resumo}`)
  const nivel = infoNivel(obj.nivel)
  if (nivel) linhas.push(`Nível de conhecimento: ${nivel.nome.toLowerCase()}. ${nivel.instrucao}`)
  if (obj.foco?.length) linhas.push(`Foque em: ${obj.foco.join('; ')}.`)
  if (obj.evitar?.length) linhas.push(`Não crie nada sobre: ${obj.evitar.join('; ')}. Isso vale também para spoilers.`)
  return linhas.length ? `## Objetivo do baralho\n${linhas.join('\n')}\n\n` : ''
}

/** Instrução completa para colar na IA. */
export function montarInstrucao(p: PedidoIA): string {
  const fonte = fonteDe(p.origem)
  const arquivo = p.origem === 'arquivo'
  const objetivo = objetivoTexto(p.baralho?.objetivo)
  const cobertos = jaCobertos({ temas: p.baralho?.temas ?? [], cartoes: p.baralho?.cartoes ?? [] })
  const coberturaSecao = cobertos
    ? `## Já cobertos\nJá cobertos (não repita o mesmo assunto com a mesma pergunta; pode aprofundar):\n${cobertos}\n\n`
    : ''
  const prioridade = objetivo ? 'Priorize o que mais serve ao objetivo.' : 'Priorize o que é mais importante do assunto.'
  return `Você vai criar flashcards de estudo para o app Filidilo. ${arquivo ? 'Primeiro siga "Antes de criar os cartões"; depois, responda SOMENTE com um bloco de código JSON, sem texto antes ou depois (veja "Entrega").' : 'Responda SOMENTE com um bloco de código JSON, sem texto antes ou depois (veja "Entrega").'}

## Material
${origemTexto(p)}

## Quantidade e tipos
${arquivo ? `${quantidadeArquivo()} ${textoProporcao(p.mistura)}` : `Crie ${p.quantidade} cartões. ${textoProporcao(p.mistura, p.quantidade)}`}

${objetivo}## Temas
${temasTexto(p)}

${coberturaSecao}## Formato da resposta
Um objeto JSON com "instrucao", "temas" e "cartoes":
{ "instrucao": "${codigoInstrucao('criar')}", "temas": [ { "id": "...", "nome": "..." } ], "cartoes": [ ... ] }
${regraCodigo('criar')}

${regrasTipos(fonte)}

${regraEnunciadoSozinho()}

${regraNaoEntregar()}

${regraRespostaCurta()}

${regraExplicacao()}

## Regras
- Português do Brasil. Uma ideia por cartão. Pergunta que se entende sozinha, sem "segundo o texto".
- Fiel ao material: não invente dados, valores ou fórmulas que não estejam nele${p.origem === 'tema' ? ' (aqui, fiel ao conhecimento estabelecido)' : ''}.
${regraPagina(p.origem)}- ${prioridade}
${regrasTextoJson()}

## Exemplo (formato; não copie o conteúdo)
\`\`\`json
${jsonCompacto(EXEMPLOS)}
\`\`\`
`
}

/**
 * Mais cartões do mesmo material: pedido curto para colar na conversa em que o arquivo já foi anexado.
 * A IA já tem as regras e o material; aqui vão só os cartões que o baralho já tem, para não repetir.
 */
export function montarMaisDoMaterial(p: { baralho: Pick<Baralho, 'temas' | 'cartoes'>; mistura: Mistura }): string {
  const cobertos = jaCobertos({ temas: p.baralho.temas, cartoes: p.baralho.cartoes })
  const temas = p.baralho.temas.map((t) => `"${t.id}" (${t.nome})`).join(', ')
  return `Quero mais flashcards do mesmo material desta conversa (não vou anexar de novo).
- Use primeiro as páginas ou imagens que ainda não viraram cartão; depois, aprofunde o que já foi visto.
- Pergunte quantos cartões eu quero (sugira um número) e espere. ${quantidadeArquivo()}
- ${textoProporcao(p.mistura)}
- Siga as mesmas regras e o mesmo formato de cartão da primeira instrução, com "fonte.pagina". Se a primeira instrução não pedia os campos de variação abaixo, use-os mesmo assim: este formato vale a partir de agora.
${temas ? `- Reaproveite os temas que o baralho já tem, com o mesmo "id": ${temas}.\n` : ''}${cobertos ? `\nJá tenho estes (não repita a mesma pergunta):\n${cobertos}\n` : ''}
## Campos de variação
${REGRA_CONCEITO_VF}
${REGRA_ASSOCIACAO}
${REGRA_COLUNAS}

${regraVariacoes()}

${regraEnunciadoSozinho()}

${regraRespostaCurta()}

${regraExplicacao()}

## Entrega
Depois da quantidade, responda SOMENTE com um objeto JSON {"instrucao": "${codigoInstrucao('criar')}", "temas": [...], "cartoes": [...]}, sem texto antes ou depois.
${regraCodigo('criar')}
${regraEntrega()}
${REGRA_COMPACTO.replace(', como no exemplo', '')}
`
}

/** Pedido de formatação: a pessoa já tem perguntas e respostas (em qualquer formato) e a IA só as converte. */
export function montarInstrucaoFormatacao(p: {
  texto: string
  baralho?: Pick<Baralho, 'titulo' | 'temas'> & Partial<Pick<Baralho, 'objetivo' | 'cartoes'>>
  /** Baralho novo: a IA também sugere título e objetivo (bloco "baralho"). */
  novo?: { titulo?: string }
}): string {
  const fonte = '"fonte": { "apostila": "Perguntas próprias" }'
  const cobertos = p.novo ? '' : jaCobertos({ temas: p.baralho?.temas ?? [], cartoes: p.baralho?.cartoes ?? [] })
  const coberturaSecao = cobertos ? `## Já cobertos\nNão repita estes assuntos com a mesma pergunta:\n${cobertos}\n\n` : ''
  const nomeDado = p.novo?.titulo?.trim()
  const baralhoFormato = p.novo ? '"baralho": { "titulo": "...", "objetivo": "..." }, ' : ''
  const baralhoRegra = p.novo
    ? `Estas perguntas vão formar um baralho novo. Em "baralho", ${nomeDado ? `use o título "${nomeDado.slice(0, 40)}"` : 'dê um título curto (até 40 caracteres) que diga o assunto das perguntas'} e, em "objetivo", uma frase (até 160 caracteres) sobre o que o baralho ajuda a estudar.\n`
    : ''
  return `Você vai converter perguntas e respostas que eu já tenho em flashcards para o app Filidilo. Responda SOMENTE com um bloco de código JSON, sem texto antes ou depois (veja "Entrega").

## Material
As perguntas e respostas estão abaixo, entre as linhas ===. Podem estar em qualquer formato (lista, "P:/R:", tabela, texto corrido).
===
${p.texto.trim()}
===

## Como converter
- Converta cada item em um cartão, mantendo o sentido e as palavras da pessoa. Não invente, não complete e não corrija conteúdo (a única coisa que você completa é o gabarito que falta numa questão de múltipla escolha). Se a resposta original estiver incompleta ou incorreta, mantenha como está.
- Única exceção ao "não corrija": se a pergunta original entregar a resposta (veja "Não entregue a resposta"), reescreva só a pergunta, ou troque o tipo (por exemplo, de "lacunas" para "conceito"), para que ela não entregue. A resposta continua a da pessoa, com as palavras dela. As alternativas erradas que você criar seguem a mesma regra.
- Um cartão por ideia. Escolha o tipo que melhor encaixa: "conceito" para pergunta aberta com resposta, "vf" para afirmação verdadeira ou falsa, "associacao" para pergunta com alternativas ou com resposta curta, "lacunas" para frase de completar (com ____ ou espaço em branco no original), "colunas" para uma lista de pares (termo e definição, autor e obra; os pares da pessoa, sem inventar outros), "calculo" só se houver exercício com números.
- Questão de múltipla escolha (alternativas marcadas com A) B) C), a., (a), 1) 2) ou parecido) vira SEMPRE "associacao", nunca "conceito":
  - "frente": só a pergunta, sem as alternativas e sem número ou cabeçalho da questão ("Questão 31 | BWM", "31."). A sigla ou assunto do cabeçalho pode virar o tema.
  - "opcoes": o texto de cada alternativa, sem a letra, na ordem original. Use só as alternativas originais: não crie erradas novas.
  - "correta": o índice (começando em 0) da alternativa certa segundo o gabarito, que pode estar junto da questão ou numa lista no fim ("31-B", "Gabarito: B").
  - Sem gabarito, resolva a questão com conhecimento consolidado, marque a certa e diga em "explicacao" por que ela é a certa. Nunca mande uma questão de múltipla escolha para "naoConvertidos" por falta de gabarito.
  - Não use "outrasFormas" aqui: as alternativas já vêm da questão, e uma outra forma da certa (mais longa ou com palavras da pergunta) entregaria a resposta. Crie só "outrasFrentes" (outros enunciados da mesma pergunta, que funcionem com as mesmas alternativas e também sem elas).
  - Se a pergunta original só faz sentido com a lista à vista ("Assinale a alternativa incorreta", "Qual das opções…", "exceto"), mantenha-a como está, ponha "soComOpcoes": true no cartão e não crie "outrasFrentes" (veja "Enunciado que vale sem as alternativas").
- Fora as questões de múltipla escolha, crie as variações de cada tipo (veja "Variações"): "outrasFrentes" e, no V/F, "variantes". Elas só reescrevem o que o item já diz, sem acrescentar fato novo; a resposta continua a da pessoa.
- A "frente" é a pergunta da pessoa: não a troque por outra. No tipo "conceito" (pergunta aberta), não crie "outrasFrentes": outro enunciado costuma pedir outra coisa que não a resposta que a pessoa escreveu (ex.: pedir o nome quando ela respondeu com a definição).
- Se um item não couber em nenhum tipo ou não tiver resposta (fora a questão de múltipla escolha sem gabarito, que você resolve), não crie cartão para ele: liste o texto dele em "naoConvertidos".
- Se o item tiver fonte (página, aula), mantenha; senão use "Perguntas próprias".

${coberturaSecao}## Formato da resposta
{ "instrucao": "${codigoInstrucao('formatar')}", ${baralhoFormato}"temas": [ { "id": "...", "nome": "..." } ], "cartoes": [ ... ], "naoConvertidos": [ "texto do item que ficou de fora" ] }
${regraCodigo('formatar')}
${baralhoRegra}Crie de 2 a 8 temas que organizem os itens (id em minúsculas, sem acento, com hífens).

${regrasTipos(fonte, false)}

${regraEnunciadoSozinho()}

${regraNaoEntregar()}

## Regras
- Português do Brasil. Pergunta que se entende sozinha, sem "segundo o texto".
${regrasTextoJson()}

## Exemplo (formato; não copie o conteúdo)
\`\`\`json
${jsonCompacto(EXEMPLOS)}
\`\`\`
`
}

/** Mensagem para colar na IA quando alguns cartões vieram com problema. `tipo` é a instrução da conversa: o código dela volta na correção. */
export function montarCorrecao(problemas: { id: string; erros: string[] }[], erroGeral?: string, tipo?: TipoInstrucao): string {
  const codigo = tipo ? `"instrucao": "${codigoInstrucao(tipo)}", ` : ''
  const formato = tipo === 'renovar' ? `{${codigo}"cartoes": [...]}` : `{${codigo}"temas": [...], "cartoes": [...]}`
  const linhas = ['Alguns cartões da sua resposta não passaram na validação do app Filidilo.']
  if (erroGeral) linhas.push(`Problema geral: ${erroGeral}`)
  for (const p of problemas) linhas.push(`- Cartão "${p.id}": ${p.erros.join('; ')}`)
  linhas.push('', `Corrija e devolva SOMENTE um bloco JSON no mesmo formato (${formato}), apenas com os cartões corrigidos.`, regraEntrega())
  return linhas.join('\n')
}
