// "Exatamente como escrevi" (P168). A IA só separa o texto da pessoa em cartões; o app confere cada trecho com o
// que foi colado. O que a IA devolve serve para LOCALIZAR: o cartão grava o trecho original, e a resposta certa
// (alternativa ou V/F) é a que o texto marca. O que não bate é recusado.
import { MARCADOR, partesDaFrente } from '../lacunas'
import type { Cartao } from '../types'
import { jsonCompacto, REGRA_COMPACTO, regraEntrega } from './instrucao'
import { codigoInstrucao, regraCodigo } from './versoes'

export const FONTE_EXATA = 'Perguntas próprias'

// ───────────────────────── instrução ─────────────────────────

export const EXEMPLO_EXATO = {
  temas: [{ id: 'geral', nome: 'Geral' }],
  cartoes: [
    { id: 'c1', tipo: 'conceito', tema: 'geral', frente: 'Qual é a unidade de força no SI?', verso: 'newton' },
    { id: 'c2', tipo: 'associacao', tema: 'geral', frente: 'Qual destes é um gás nobre?', opcoes: ['Oxigênio', 'Hélio', 'Cloro'], correta: 1 },
    { id: 'c3', tipo: 'vf', tema: 'geral', frente: 'A água ferve a 90 °C ao nível do mar.', resposta: false },
    { id: 'c4', tipo: 'lacunas', tema: 'geral', frente: 'A capital da Austrália é ____.', respostas: ['Camberra'] },
  ],
}

export function montarInstrucaoExata(p: { texto: string; novo?: { titulo?: string } }): string {
  const nomeDado = p.novo?.titulo?.trim()
  const baralhoFormato = p.novo ? '"baralho": { "titulo": "...", "objetivo": "..." }, ' : ''
  const baralhoRegra = p.novo
    ? `Estas perguntas vão formar um baralho novo. Em "baralho", ${nomeDado ? `use o título "${nomeDado.slice(0, 40)}"` : 'dê um título curto (até 40 caracteres) que diga o assunto'} e, em "objetivo", uma frase (até 160 caracteres) sobre o que o baralho ajuda a estudar.\n`
    : ''
  return `Você vai separar em flashcards, para o app Filidilo, perguntas e respostas que eu já escrevi. Seu trabalho é só COPIAR para o formato abaixo, sem mudar nada. O app compara cada texto seu com o meu e recusa o que for diferente. Responda SOMENTE com um bloco de código JSON, sem texto antes ou depois (veja "Entrega").

## Material
Está abaixo, entre as linhas ===.
===
${p.texto.trim()}
===

## Regra principal: copiar letra por letra
- Pergunta, resposta e alternativas ficam EXATAMENTE como eu escrevi: mesmas palavras, mesma ordem, mesma pontuação.
- Não reescreva, não resuma, não complete, não traduza e não corrija nada, nem ortografia, acento ou erro de conteúdo.
- Não acrescente nada: nenhum outro enunciado, outra forma de dizer a resposta, alternativa, explicação, fórmula entre $ ou negrito que não esteja no meu texto.
- Deixe de fora só o que organiza a lista: número da questão ("1.", "Questão 31"), letra da alternativa ("a)"), rótulos ("P:", "R:", "Gabarito:") e a marca de qual é a certa ("*", "(x)", "(V)", "(F)").
- Nunca responda por mim. Item sem resposta no meu texto (pergunta sem resposta, alternativas sem gabarito, afirmação sem V ou F) não vira cartão: copie o item em "naoConvertidos".
- Um item meu vira um cartão. Converta todos, na ordem em que estão.

## Tipos (use só estes quatro)
- "conceito": pergunta (ou termo) com uma resposta escrita. "frente" e "verso".
- "associacao": pergunta com alternativas. "frente" (só a pergunta), "opcoes" (TODAS as alternativas, na minha ordem, sem a letra) e "correta" (índice da certa segundo o gabarito, começando em 0).
- "vf": afirmação marcada como verdadeira ou falsa. "frente" e "resposta" (true ou false).
- "lacunas": frase com uma parte em branco ou com a palavra marcada entre [ ], { } ou ** **. "frente" com ____ no lugar de cada lacuna e "respostas" (uma por lacuna, na ordem, copiadas do meu texto). Frase sem lacuna marcada não vira "lacunas": você não escolhe a palavra. Lacuna que já vem com alternativas é "associacao".
- Não use outros tipos. Item que não couber (como um exercício de ligar colunas) vai para "naoConvertidos".

Cada cartão tem "id" (curto e único, ex.: "c1"), "tipo" e "tema" (o id de um tema). "explicacao" só quando o meu texto já traz uma explicação para o item, copiada como está.

## Formato da resposta
{ "instrucao": "${codigoInstrucao('exato')}", ${baralhoFormato}"temas": [ { "id": "...", "nome": "..." } ], "cartoes": [ ... ], "naoConvertidos": [ "texto do item que ficou de fora" ] }
${regraCodigo('exato')}
${baralhoRegra}Crie de 1 a 8 temas que organizem os itens (id em minúsculas, sem acento, com hífens).

## Entrega
${regraEntrega()}
${REGRA_COMPACTO}
- Se não couber numa resposta só, divida em blocos de até 15 cartões, cada bloco um JSON completo no mesmo formato. Avise no fim que há mais blocos.

## Exemplo (formato; não copie o conteúdo)
\`\`\`json
${jsonCompacto(EXEMPLO_EXATO)}
\`\`\`
`
}

export function montarCorrecaoExata(problemas: { id: string; erros: string[] }[]): string {
  return [
    'O app Filidilo comparou os seus cartões com o meu texto e recusou estes:',
    ...problemas.map((p) => `- Cartão "${p.id}": ${p.erros.join('; ')}`),
    '',
    'Refaça só esses, copiando letra por letra do meu texto, sem reescrever, completar nem responder por mim. Mantenha o "id" de cada um. "frente" é só a pergunta, nunca com a resposta junto; a resposta vai no campo dela. Se o item não tiver resposta no meu texto, não crie o cartão: ponha o item em "naoConvertidos".',
    `Devolva SOMENTE um bloco JSON: {"instrucao": "${codigoInstrucao('exato')}", "temas": [...], "cartoes": [...], "naoConvertidos": [...]}.`,
    regraEntrega(),
  ].join('\n')
}

/**
 * Junta uma resposta nova (correção ou próximo bloco) à anterior. O cartão com o mesmo id entra no lugar quando
 * é a correção de um recusado (`recusados`) ou repete a pergunta; senão é outro cartão e vai para o fim.
 * O que não voltou continua como estava.
 */
export function juntarRespostas(anterior: unknown, nova: unknown, recusados: Set<string> = new Set()): Record<string, unknown> {
  const obj = (d: unknown) => (Array.isArray(d) ? { cartoes: d } : { ...(d as Record<string, unknown>) }) as Record<string, unknown>
  const lista = (v: unknown) => (Array.isArray(v) ? (v as unknown[]) : [])
  const comId = (v: unknown) => lista(v).map((c, i) => ({ ...(c as Bruto), id: String((c as Bruto)?.id ?? `#${i + 1}`) }) as Bruto)
  const a = obj(anterior)
  const n = obj(nova)
  const cartoes = comId(a.cartoes ?? a.cards)
  for (const novo of comId(n.cartoes ?? n.cards)) {
    let id = String(novo.id)
    const i = cartoes.findIndex((c) => c.id === id)
    if (i >= 0 && (recusados.has(id) || agulha(cartoes[i].frente) === agulha(novo.frente))) cartoes[i] = novo
    else {
      for (let k = 2; cartoes.some((c) => c.id === id); k++) id = `${String(novo.id)}-${k}`
      cartoes.push({ ...novo, id })
    }
  }
  return {
    ...a,
    cartoes,
    temas: [...lista(a.temas), ...lista(n.temas)],
    naoConvertidos: [...new Set([...lista(a.naoConvertidos), ...lista(n.naoConvertidos)])],
  }
}

/** Mantém o id interno de quem já estava na conferência, para as caixas desmarcadas continuarem valendo. */
export function manterIds<T extends { idIA: string; cartao: Cartao }>(novos: T[], antes: T[] = []): T[] {
  const ids = new Map(antes.map((c) => [c.idIA, c.cartao.id]))
  return novos.map((c) => (ids.has(c.idIA) ? { ...c, cartao: { ...c.cartao, id: ids.get(c.idIA)! } } : c))
}

// ───────────────────────── comparação ─────────────────────────

interface Trecho {
  ini: number
  fim: number
}

interface Normal {
  texto: string
  /** Posição, no original, do começo e do fim de cada caractere normalizado. */
  de: number[]
  ate: number[]
}

/** O texto como é comparado: sem diferença de espaços, quebras, aspas, travessões, maiúsculas ou marca de lacuna. Acentos contam. */
function normalizar(original: string): Normal {
  let texto = ''
  const de: number[] = []
  const ate: number[] = []
  const por = (ch: string, i: number, f: number) => {
    texto += ch
    de.push(i)
    ate.push(f)
  }
  const lacuna = /_{2,}|\.{3,}|…|\([ \t]*\)|\[[ \t]*\]/y
  for (let i = 0; i < original.length; ) {
    lacuna.lastIndex = i
    const m = lacuna.exec(original)
    if (m) {
      for (const ch of MARCADOR) por(ch, i, i + m[0].length)
      i += m[0].length
      continue
    }
    const c = original[i]
    if (/[​-‏⁠﻿­]/.test(c)) i++
    else if (/\s/.test(c)) {
      if (texto.endsWith(' ')) ate[ate.length - 1] = i + 1
      else por(' ', i, i + 1)
      i++
    } else {
      const igual = /[“”„«»]/.test(c) ? '"' : /[‘’‚´`]/.test(c) ? "'" : /[‐-―−]/.test(c) ? '-' : c.toLowerCase()
      por(igual[0], i, i + 1)
      i++
    }
  }
  return { texto, de, ate }
}

const LETRA = /[\p{L}\p{N}]/u

/** O que se procura: o texto da IA sem a pontuação das pontas e sem numeração ou letra de alternativa. */
function agulha(s: unknown): string {
  if (typeof s !== 'string') return ''
  const limpo = s
    .normalize('NFC')
    .trim()
    .replace(/^(?:quest[ãa]o\s*\d+\s*[:.)-]?\s*|\d{1,3}[.)]\s+|[pr]:\s*|\(?[a-h]\)\s+)/i, '')
  return normalizar(limpo).texto.trim().replace(/[\s.;,:?!]+$/, '')
}

const sobrepoe = (a: Trecho, usados: Trecho[]) => usados.some((u) => a.ini < u.fim && u.ini < a.fim)

/** Primeira ocorrência inteira (não no meio de uma palavra) de `alvo` entre `de` e `ate` do original, fora dos trechos já usados. */
function achar(n: Normal, alvo: string, de: number, ate: number, usados: Trecho[]): Trecho | null {
  if (!alvo) return null
  for (let k = n.texto.indexOf(alvo); k >= 0; k = n.texto.indexOf(alvo, k + 1)) {
    const fimK = k + alvo.length - 1
    const t = { ini: n.de[k], fim: n.ate[fimK] }
    if (t.ini < de) continue
    if (t.fim > ate) return null
    if (LETRA.test(alvo[0]) && LETRA.test(n.texto[k - 1] ?? '')) continue
    if (LETRA.test(alvo[alvo.length - 1]) && LETRA.test(n.texto[fimK + 1] ?? '')) continue
    if (!sobrepoe(t, usados)) return t
  }
  return null
}

/** Estende o trecho à pontuação que é dele: ponto final, interrogação, parêntese ou aspas que fecham. */
function estender(original: string, t: Trecho): Trecho {
  let { ini, fim } = t
  const conta = (re: RegExp) => (original.slice(ini, fim).match(re) ?? []).length
  for (;;) {
    const c = original[fim]
    if (c === undefined) break
    if (/[.?!…%°]/.test(c)) fim++
    else if (c === ')' && conta(/\(/g) > conta(/\)/g)) fim++
    else if (/["”]/.test(c) && conta(/["“”]/g) % 2) fim++
    else if (c === ':' && /^[ \t]*(\n|$)/.test(original.slice(fim + 1))) fim++
    else break
  }
  for (;;) {
    const c = original[ini - 1]
    if (c === undefined) break
    if (c === '¿' || c === '¡') ini--
    else if (c === '(' && conta(/\)/g) > conta(/\(/g)) ini--
    else if (/["“]/.test(c) && conta(/["“”]/g) % 2) ini--
    else break
  }
  return { ini, fim }
}

/** O trecho original, pronto para o cartão: quebra de linha no meio da frase (PDF) vira espaço. */
function recorte(original: string, t: Trecho): string {
  return original
    .slice(t.ini, t.fim)
    .replace(/[ \t]*\n[ \t]*/g, '\n')
    .replace(/([^\n.:?!;])\n(?!\n|[-•*]\s|\d+[.)]\s|\(?[a-zA-Z]\)\s)/g, '$1 ')
    .trim()
}

// ───────────────────────── o que organiza a lista (não é conteúdo) ─────────────────────────

const PALAVRA_VF = '(?:verdadeir[ao]|fals[ao]|certo|errado|v|f)(?![\\p{L}\\p{N}])'
const ROTULO = '(?:pergunta|resposta correta|resposta certa|resposta|resp|gabarito|correta|certa|alternativa correta|explica[çc][ãa]o|justificativa|coment[áa]rio|letra|p|r|q)(?![\\p{L}\\p{N}])\\.?'
const MARCA_CERTA = '(?:\\*+|[✓✔✅☑]\\uFE0F?|[(\\[]\\s*[xX✓✔]\\s*[)\\]]|\\((?:resposta\\s+)?(?:correta|certa)\\))'
const COMUM = `\\s+|[-–—:;=|>→⇒•·,.#_<]|\\[|\\]|\\{|\\}|${MARCA_CERTA}|${ROTULO}|[(\\[]\\s*(?:v|f)?\\s*(?:\\/\\s*[vf]\\s*)?[)\\]]|\\(?[a-h]\\)|(?<![\\p{L}\\p{N}])[a-h](?![\\p{L}\\p{N}])`
const NUMERACAO = '(?:quest[ãa]o|pergunta|exerc[íi]cio|item)?\\s*\\d{1,3}\\s*[.)º°:-]'
const SO_RUIDO = new RegExp(`^(?:${COMUM})*$`, 'iu')
const SO_RUIDO_INICIO = new RegExp(`^(?:${COMUM}|${NUMERACAO})*$`, 'iu')
const SO_RUIDO_VF = new RegExp(`^(?:${COMUM}|${NUMERACAO}|${PALAVRA_VF}|[()/?]|é|ou)*$`, 'iu')
const CABECALHO = /^\s*(?:quest[ãa]o|exerc[íi]cio)\s*\d{1,3}\b.{0,50}$/i
const TITULO = /^\s*(?:#.*|.*:\s*|[^\p{Ll}]{3,60})$/u
const ALTERNATIVA = /^\s*(?:[*✓✔]\s*)?(?:\([a-hA-H]\)|[a-hA-H][).])\s+\S/
const LINHA_GABARITO = /^\s*(?:gabarito|respostas?)?\s*:?\s*(?:\d{1,3}\s*[-.):=]?\s*(?:[a-h]|v|f|verdadeiro|falso|certo|errado)\s*[,;|/.]?\s*)+$/i

/** Gabarito em lista ("1-B, 2-V"): número da questão → resposta. */
function lerListaGabarito(linhas: string[]): Map<number, string> {
  const mapa = new Map<number, string>()
  for (const linha of linhas) {
    if (!LINHA_GABARITO.test(linha)) continue
    for (const m of linha.matchAll(/(\d{1,3})\s*[-.):=]?\s*(verdadeiro|falso|certo|errado|[a-hvf])(?![\p{L}\p{N}])/giu)) mapa.set(Number(m[1]), m[2].toLowerCase())
  }
  return mapa
}

const valorVF = (s: string): boolean => /^(v|verdadeir|certo)/i.test(s)

// ───────────────────────── conferência ─────────────────────────

interface Linha {
  ini: number
  fim: number
  texto: string
}

function linhasDe(original: string): Linha[] {
  let pos = 0
  return original.split('\n').map((texto) => {
    const l = { ini: pos, fim: pos + texto.length, texto }
    pos = l.fim + 1
    return l
  })
}

export interface Conferido {
  /** O cartão remontado só com os campos permitidos, com o texto da pessoa. */
  cartao: Cartao
  erros: string[]
}

type Bruto = Record<string, unknown>

const FORA = (o: string) => `${o} não está igual no texto que você colou`

/**
 * Confere os cartões (já com id, tema e carimbo) com o texto colado.
 * Devolve cada um remontado com os trechos originais e os problemas, e os trechos que não entraram em cartão nenhum.
 */
export function verificarExatos(textoColado: string, cartoes: Cartao[]): { cartoes: Conferido[]; sobras: string[] } {
  const original = textoColado.normalize('NFC').replace(/\r\n?/g, '\n')
  const n = normalizar(original)
  const linhas = linhasDe(original)
  const gabarito = lerListaGabarito(linhas.map((l) => l.texto))
  const usados: Trecho[] = []
  const linhaDe = (pos: number) => linhas.findIndex((l) => pos <= l.fim)

  // 1. Onde está cada pergunta. A IA costuma manter a ordem; se não, procura no texto todo.
  let cursor = 0
  const itens = cartoes.map((c) => {
    const r = c as unknown as Bruto
    const erros: string[] = []
    const marcadas: { trecho: Trecho; respostas: Trecho[] } | null = c.tipo === 'lacunas' ? acharLacunaMarcada(n, original, r, usados) : null
    const alvo = agulha(r.frente)
    let frente = achar(n, alvo, cursor, original.length, usados) ?? achar(n, alvo, 0, original.length, usados)
    if (frente) frente = estender(original, frente)
    else if (marcadas) frente = marcadas.trecho
    if (frente) {
      usados.push(frente)
      cursor = frente.fim
    }
    return { c, r, erros, frente, marcadas: frente && marcadas && frente === marcadas.trecho ? marcadas.respostas : null, trechos: frente ? [frente] : ([] as Trecho[]) }
  })

  const inicios = itens.flatMap((i) => (i.frente ? [i.frente.ini] : [])).sort((a, b) => a - b)

  const saida = itens.map((item) => {
    const { c, r, erros, frente, trechos } = item
    const base: Bruto = { id: c.id, tema: c.tema, tipo: c.tipo, origem: c.origem, instrucao: c.instrucao, fonte: { apostila: FONTE_EXATA }, comoEscrito: true }
    if (!c.instrucao) delete base.instrucao
    const fica = { ...base, ...camposDaIA(r) }
    if (!['conceito', 'vf', 'associacao', 'lacunas'].includes(c.tipo)) {
      erros.push(`o tipo "${c.tipo}" não vale quando é exatamente como você escreveu`)
      return { item, cartao: fica }
    }
    if (!frente) {
      erros.push(FORA('a pergunta'))
      return { item, cartao: fica }
    }
    // A janela do cartão: da linha da pergunta até a próxima pergunta.
    const anterior = Math.max(0, ...usados.filter((u) => u.fim <= frente.ini).map((u) => u.fim))
    const de = Math.max(linhas[linhaDe(frente.ini)].ini, anterior)
    const ate = inicios.find((p) => p > frente.ini) ?? original.length
    const numero = numeroDaQuestao(linhas, linhaDe(frente.ini), frente.ini)

    const pegar = (valor: unknown): Trecho | null => {
      const alvo = agulha(valor)
      const t = achar(n, alvo, frente.fim, ate, usados) ?? achar(n, alvo, de, ate, usados)
      if (!t) return null
      const e = estender(original, t)
      usados.push(e)
      trechos.push(e)
      return e
    }

    const cartao: Bruto = { ...base, frente: recorte(original, frente) }

    if (c.tipo === 'conceito') {
      const verso = pegar(r.verso)
      if (!verso) erros.push(FORA('a resposta'))
      cartao.verso = verso ? recorte(original, verso) : r.verso
    }

    if (c.tipo === 'associacao') {
      const opcoes = Array.isArray(r.opcoes) ? r.opcoes : []
      const achadas = opcoes.map((o, i) => ({ i, texto: o, trecho: pegar(o) }))
      for (const a of achadas) if (!a.trecho) erros.push(FORA(`a alternativa "${String(a.texto)}"`))
      // A ordem é a do texto, não a da IA.
      const ordem = [...achadas].sort((a, b) => (a.trecho?.ini ?? Infinity) - (b.trecho?.ini ?? Infinity))
      const textos = ordem.map((a) => (a.trecho ? recorte(original, a.trecho) : String(a.texto)))
      cartao.opcoes = textos
      cartao.soComOpcoes = true
      const daIA = ordem.findIndex((a) => a.i === r.correta)
      const repetida: Trecho[] = []
      const certa = certaNoTexto(original, linhas, ordem.map((a) => a.trecho), textos, de, ate, numero === null ? undefined : gabarito.get(numero), repetida)
      usados.push(...repetida)
      trechos.push(...repetida)
      if (certa === null) erros.push('não achei no seu texto qual alternativa é a certa')
      cartao.correta = certa ?? Math.max(0, daIA)
    }

    if (c.tipo === 'vf') {
      const certa = vfNoTexto(original, de, ate, trechos, numero === null ? undefined : gabarito.get(numero))
      if (certa === null) erros.push('não achei no seu texto se a afirmação é verdadeira ou falsa')
      cartao.resposta = certa ?? r.resposta === true
    }

    if (c.tipo === 'lacunas') {
      const respostas = Array.isArray(r.respostas) ? r.respostas : []
      if (item.marcadas) {
        // A frase veio completa, com a palavra marcada: o ____ entra no lugar da marca.
        cartao.frente = recorte(original, frente)
          .replace(/\*\*(.+?)\*\*|\{\{(.+?)\}\}|\{(.+?)\}|\[(.+?)\]/g, MARCADOR)
        cartao.respostas = item.marcadas.map((t) => recorte(original, t))
      } else {
        if (!recorte(original, frente).match(/_{2,}|\.{3,}|…|\([ \t]*\)|\[[ \t]*\]/)) erros.push('a lacuna não está marcada no seu texto')
        cartao.frente = recorte(original, frente).replace(/_{2,}|\.{3,}|…|\([ \t]*\)|\[[ \t]*\]/g, MARCADOR)
        cartao.respostas = respostas.map((resposta, i) => {
          const t = pegar(resposta)
          if (!t) erros.push(FORA(`a resposta da lacuna ${i + 1}`))
          return t ? recorte(original, t).replace(/[.]$/, '') : String(resposta)
        })
      }
    }

    // A explicação é opcional: a que não está no texto sai, sem recusar o cartão.
    if (typeof r.explicacao === 'string' && r.explicacao.trim()) {
      const e = pegar(r.explicacao)
      if (e) cartao.explicacao = recorte(original, e)
    }
    return { item, cartao }
  })

  // 2. Contra corte e omissão: o que sobrou perto de um trecho usado só pode ser o que organiza a lista.
  for (const { item } of saida) {
    if (!item.frente || item.erros.length) continue
    const problema = sobraDoCartao(original, linhas, item.trechos, usados, inicios, item.c.tipo)
    if (problema) item.erros.push(problema)
  }

  const sobras = linhas
    .filter((l) => l.texto.trim() && !sobrepoe(l, usados) && !SO_RUIDO_VF.test(l.texto.trim()) && !LINHA_GABARITO.test(l.texto) && !/^\s*(?:quest[ãa]o|exerc[íi]cio)\s*\d{1,3}\s*$/i.test(l.texto))
    .map((l) => l.texto.trim())

  return { cartoes: saida.map(({ item, cartao }) => ({ cartao: cartao as unknown as Cartao, erros: item.erros })), sobras }
}

/** O que a IA mandou, só nos campos permitidos: para mostrar um cartão recusado. */
function camposDaIA(r: Bruto): Bruto {
  const o: Bruto = {}
  for (const k of ['frente', 'verso', 'opcoes', 'correta', 'resposta', 'respostas']) if (r[k] !== undefined) o[k] = r[k]
  return o
}

/** Lacuna escrita como frase completa com a palavra marcada: [x], {x}, {{x}} ou **x**. */
function acharLacunaMarcada(n: Normal, original: string, r: Bruto, usados: Trecho[]): { trecho: Trecho; respostas: Trecho[] } | null {
  if (typeof r.frente !== 'string' || !Array.isArray(r.respostas)) return null
  const partes = partesDaFrente(r.frente)
  if (partes.length !== r.respostas.length + 1) return null
  for (const [abre, fecha] of [['[', ']'], ['{', '}'], ['{{', '}}'], ['**', '**']]) {
    const frase = partes.reduce((acc, p, i) => acc + p + (i < (r.respostas as unknown[]).length ? `${abre}${String((r.respostas as unknown[])[i])}${fecha}` : ''), '')
    const t = achar(n, agulha(frase), 0, original.length, usados)
    if (!t) continue
    const trecho = estender(original, t)
    let desde = trecho.ini
    const respostas: Trecho[] = []
    for (const resposta of r.respostas) {
      const a = achar(n, agulha(resposta), desde, trecho.fim, [])
      if (!a) return null
      respostas.push(a)
      desde = a.fim
    }
    return { trecho, respostas }
  }
  return null
}

/** O número da questão: antes da pergunta, na mesma linha, ou num cabeçalho "Questão 31" logo acima. */
function numeroDaQuestao(linhas: Linha[], i: number, ini: number): number | null {
  const antes = linhas[i].texto.slice(0, ini - linhas[i].ini)
  const m = /(\d{1,3})\s*[.)º°:-]\s*(?:[(\[]\s*[vf]?\s*[)\]]\s*)?$/i.exec(antes)
  if (m) return Number(m[1])
  for (let k = i - 1; k >= 0 && k >= i - 2; k--) {
    const c = /^\s*(?:quest[ãa]o|exerc[íi]cio)?\s*(\d{1,3})\b/i.exec(linhas[k].texto)
    if (c && CABECALHO.test(linhas[k].texto)) return Number(c[1])
  }
  return null
}

/** Qual alternativa o texto marca: sinal na própria alternativa, "Gabarito: B" (ou o texto dela) ou a lista no fim. */
function certaNoTexto(
  original: string,
  linhas: Linha[],
  trechos: (Trecho | null)[],
  textos: string[],
  de: number,
  ate: number,
  daLista: string | undefined,
  doCartao: Trecho[],
): number | null {
  const letraDe: (string | null)[] = []
  const marcada: number[] = []
  const marca = new RegExp(MARCA_CERTA, 'iu')
  trechos.forEach((t, i) => {
    if (!t) return
    const linha = linhas.find((l) => t.ini <= l.fim)!
    // Só o que está entre esta alternativa e a vizinha da mesma linha.
    const outros = trechos.filter((o): o is Trecho => !!o && o !== t)
    const ini = Math.max(linha.ini, ...outros.filter((o) => o.fim <= t.ini).map((o) => o.fim))
    const fim = Math.min(linha.fim, ...outros.filter((o) => o.ini >= t.fim).map((o) => o.ini))
    const antes = original.slice(ini, t.ini)
    const letra = /\(?([a-h])[).]\s*(?:[*✓✔✅☑]\s*|[(\[]\s*x\s*[)\]]\s*)?$/i.exec(antes)
    letraDe[i] = letra ? letra[1].toLowerCase() : null
    const naMesmaLinha = outros.some((o) => o.ini >= linha.ini && o.ini <= linha.fim)
    const depois = original.slice(t.fim, fim)
    // Com várias na mesma linha, a marca vale para a alternativa que vem logo depois dela.
    if (marca.test(antes) || (!naMesmaLinha && marca.test(depois))) marcada.push(i)
  })
  // Marcador igual em todas (lista com "*") não marca nenhuma.
  if (marcada.length === 1) return marcada[0]

  const porLetra = (letra: string): number | null => {
    const i = letraDe.indexOf(letra)
    if (i >= 0) return i
    const k = letra.charCodeAt(0) - 97
    return letraDe.every((l) => !l) && k < textos.length ? k : null
  }
  const janela = original.slice(de, ate)
  const rotulo = /(?:gabarito|resposta(?:\s+(?:correta|certa))?|correta|certa|alternativa\s+correta|\br\s*:)\s*[:=-]?\s*(?:letra\s+)?(?:\(?([a-h])\)?(?![\p{L}\p{N}]))/iu.exec(janela)
  if (rotulo) return porLetra(rotulo[1].toLowerCase())
  // "Resposta: Hélio": o texto de uma alternativa repetido depois do rótulo.
  for (const m of janela.matchAll(/(?:gabarito|resposta(?:\s+(?:correta|certa))?|\br)\s*[:=]\s*([^\n]+)/gi)) {
    const dito = agulha(m[1])
    const i = textos.findIndex((t) => agulha(t) === dito)
    if (i >= 0) {
      doCartao.push({ ini: de + m.index + m[0].length - m[1].length, fim: de + m.index + m[0].length })
      return i
    }
  }
  return daLista && /^[a-h]$/.test(daLista) ? porLetra(daLista) : null
}

/** O V ou F que o texto marca perto da afirmação (fora da própria frase), ou na lista no fim. */
function vfNoTexto(original: string, de: number, ate: number, trechos: Trecho[], daLista: string | undefined): boolean | null {
  let resto = ''
  for (let i = de; i < ate; i++) resto += trechos.some((t) => i >= t.ini && i < t.fim) ? '\n' : original[i]
  const valores = new Set<boolean>()
  for (const linha of resto.split('\n')) {
    if (LINHA_GABARITO.test(linha) && /\d/.test(linha)) continue
    // "(V/F)" e "( )" são o comando, não a resposta.
    const sem = linha.replace(/[(\[]?\s*v\s*(?:\/|ou)\s*f\s*[)\]]?/gi, ' ')
    if (!SO_RUIDO_VF.test(sem.trim())) continue
    for (const m of sem.matchAll(/(?<![\p{L}\p{N}])(verdadeir[ao]|fals[ao]|certo|errado|v|f)(?![\p{L}\p{N}])/giu)) valores.add(valorVF(m[1]))
  }
  if (valores.size === 1) return [...valores][0]
  if (!valores.size && daLista && /^(v|f|verdadeiro|falso|certo|errado)$/.test(daLista)) return valorVF(daLista)
  return null
}

/** Sobrou texto na mesma linha de um trecho do cartão, uma alternativa de fora ou a continuação da resposta? */
function sobraDoCartao(original: string, linhas: Linha[], doCartao: Trecho[], usados: Trecho[], inicios: number[], tipo: Cartao['tipo']): string | null {
  const ruidoDoTipo = (s: string, noInicio: boolean) => (tipo === 'vf' ? SO_RUIDO_VF : noInicio ? SO_RUIDO_INICIO : SO_RUIDO).test(s.trim())
  const indices = new Set<number>()
  linhas.forEach((l, i) => {
    if (doCartao.some((t) => t.ini < l.fim && l.ini < t.fim)) indices.add(i)
  })
  const todos = [...usados, ...doCartao].sort((a, b) => a.ini - b.ini)
  for (const i of indices) {
    const l = linhas[i]
    let pos = l.ini
    for (const t of [...todos.filter((u) => u.ini < l.fim && l.ini < u.fim), { ini: l.fim, fim: l.fim }]) {
      const pedaco = original.slice(pos, Math.max(pos, t.ini))
      // Só vale o pedaço que encosta num trecho deste cartão.
      const encosta = doCartao.some((c) => c.fim === pos || c.ini === t.ini || (c.ini < l.fim && l.ini < c.fim))
      if (encosta && pedaco.trim() && !ruidoDoTipo(pedaco, pos === l.ini)) return `ficou de fora um pedaço da linha: "${pedaco.trim()}"`
      pos = Math.max(pos, t.fim)
    }
  }

  const primeira = Math.min(...indices)
  const ultima = Math.max(...indices)
  const solta = (l: Linha) =>
    !!l.texto.trim() && !sobrepoe(l, usados) && !ruidoDoTipo(l.texto, true) && !LINHA_GABARITO.test(l.texto) && !CABECALHO.test(l.texto)
  // Linha de cima: é o começo de uma frase quebrada?
  const acima = linhas[primeira - 1]
  if (acima && solta(acima) && !/[.?!:]\s*$/.test(acima.texto) && /^\s*\p{Ll}/u.test(linhas[primeira].texto)) return `ficou de fora o começo da frase: "${acima.texto.trim()}"`
  // Linhas de dentro e as coladas embaixo, até a linha em branco ou a próxima pergunta.
  const proxima = inicios.find((p) => p > linhas[ultima].fim) ?? Infinity
  for (let i = primeira + 1; i < linhas.length; i++) {
    const l = linhas[i]
    if (i > ultima) {
      if (!l.texto.trim() || l.fim >= proxima) break
      if (TITULO.test(l.texto) && !ALTERNATIVA.test(l.texto)) break
    }
    if (!solta(l)) continue
    return ALTERNATIVA.test(l.texto) && tipo === 'associacao' ? `faltou uma alternativa: "${l.texto.trim()}"` : `ficou de fora um trecho: "${l.texto.trim()}"`
  }
  return null
}
