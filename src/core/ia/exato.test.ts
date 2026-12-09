import { describe, expect, it } from 'vitest'
import { juntarRespostas, montarCorrecaoExata, montarInstrucaoExata } from './exato'
import { lerPlano, lerResposta } from './resposta'
import { sortearAlternativas } from '../alternativas'
import { frentesSozinhas } from './enunciado'
import { precisaRenovar } from './renovar'
import { formasDoCartao } from '../lacunas'
import { validar } from '../validar'
import type { CartaoAssociacao } from '../types'

const destino = { id: 'b', titulo: 'B', versao: 1, temas: [] }
const resposta = (cartoes: Record<string, unknown>[]) => ({
  instrucao: 'exato-1',
  temas: [{ id: 'geral', nome: 'Geral' }],
  cartoes: cartoes.map((c, i) => ({ id: `c${i + 1}`, tema: 'geral', ...c })),
})
const ler = (texto: string, ...cartoes: Record<string, unknown>[]) => lerResposta(resposta(cartoes), destino, 'x', { textoExato: texto })
const um = (texto: string, cartao: Record<string, unknown>) => ler(texto, cartao).cartoes[0]
const campos = (c: unknown) => c as Record<string, any>

const TEXTO = `1. Qual a unidade de força no SI?
R: newton (N)

2) Qual destes é um gás nobre?
a) Oxigênio
b) Hélio
c) Cloro
d) Ferro
e) Sódio
f) Iodo
Gabarito: B

3. (F) A água ferve a 90 °C ao nível do mar.

4. A capital da Austrália é ____. R: Camberra`

const CARTOES = [
  { tipo: 'conceito', frente: 'Qual a unidade de força no SI?', verso: 'newton (N)' },
  { tipo: 'associacao', frente: 'Qual destes é um gás nobre?', opcoes: ['Oxigênio', 'Hélio', 'Cloro', 'Ferro', 'Sódio', 'Iodo'], correta: 1 },
  { tipo: 'vf', frente: 'A água ferve a 90 °C ao nível do mar.', resposta: false },
  { tipo: 'lacunas', frente: 'A capital da Austrália é ____.', respostas: ['Camberra'] },
]

describe('exatamente como escrevi', () => {
  it('aceita os quatro tipos com o texto original e marca o cartão', () => {
    const r = ler(TEXTO, ...CARTOES)
    expect(r.cartoes.map((c) => c.erros)).toEqual([[], [], [], []])
    expect(r.sobras).toEqual([])
    const [a, b, c, d] = r.cartoes.map((x) => campos(x.cartao))
    expect([a.frente, a.verso]).toEqual(['Qual a unidade de força no SI?', 'newton (N)'])
    expect(b.opcoes).toEqual(['Oxigênio', 'Hélio', 'Cloro', 'Ferro', 'Sódio', 'Iodo'])
    expect(b.correta).toBe(1)
    expect(b.soComOpcoes).toBe(true)
    expect(c.resposta).toBe(false)
    expect([d.frente, d.respostas]).toEqual(['A capital da Austrália é ____.', ['Camberra']])
    for (const x of r.cartoes) expect(campos(x.cartao).comoEscrito).toBe(true)
  })

  it('o V/F falso sem explicação passa no validador do baralho inteiro', () => {
    const r = ler(TEXTO, ...CARTOES)
    expect(validar({ ...destino, temas: r.temasNovos, cartoes: r.cartoes.map((c) => c.cartao) })).toEqual([])
  })

  it('descarta variações, explicação inventada e campos a mais', () => {
    const c = um('Capital do Brasil? Brasília', {
      tipo: 'conceito', frente: 'Capital do Brasil?', verso: 'Brasília', outrasFrentes: ['Qual a capital?'], explicacao: 'Fica no centro.', soComOpcoes: true,
    })
    expect(c.erros).toEqual([])
    expect(Object.keys(c.cartao).sort()).toEqual(['comoEscrito', 'fonte', 'frente', 'id', 'instrucao', 'origem', 'tema', 'tipo', 'verso'])
  })

  it('grava o texto da pessoa, mesmo que a IA mude maiúsculas, aspas ou pontuação', () => {
    const c = um('o que é “inércia”?  resistência á mudança.', { tipo: 'conceito', frente: 'O que é "inércia"?', verso: 'Resistência á mudança' })
    expect(c.erros).toEqual([])
    expect(campos(c.cartao).frente).toBe('o que é “inércia”?')
    expect(campos(c.cartao).verso).toBe('resistência á mudança.')
  })

  it('recusa palavra trocada ou acento corrigido', () => {
    expect(um('P: Capital da França? R: Pariz', { tipo: 'conceito', frente: 'Capital da França?', verso: 'Paris' }).erros).toHaveLength(1)
    expect(um('Qual o orgao que bombeia? coração', { tipo: 'conceito', frente: 'Qual o órgão que bombeia?', verso: 'coração' }).erros).toHaveLength(1)
  })

  it('recusa pergunta ou resposta cortada', () => {
    expect(um('Não é verdade que a Terra é plana? Sim', { tipo: 'conceito', frente: 'a Terra é plana?', verso: 'Sim' }).erros[0]).toContain('ficou de fora')
    expect(um('Cor do céu? azul na maior parte do dia', { tipo: 'conceito', frente: 'Cor do céu?', verso: 'azul' }).erros[0]).toContain('ficou de fora')
    expect(um('Cores da bandeira?\nVerde\nAmarelo', { tipo: 'conceito', frente: 'Cores da bandeira?', verso: 'Verde' }).erros[0]).toContain('Amarelo')
  })

  it('recusa alternativa omitida ou inventada', () => {
    const t = 'Gás nobre?\na) Oxigênio\nb) Hélio*\nc) Cloro'
    expect(um(t, { tipo: 'associacao', frente: 'Gás nobre?', opcoes: ['Oxigênio', 'Hélio'], correta: 1 }).erros[0]).toContain('faltou uma alternativa')
    expect(um(t, { tipo: 'associacao', frente: 'Gás nobre?', opcoes: ['Oxigênio', 'Hélio', 'Cloro', 'Neônio'], correta: 1 }).erros[0]).toContain('Neônio')
  })

  it('a certa é a que o texto marca, não a que a IA disse', () => {
    for (const t of [
      'Gás nobre?\na) Oxigênio\nb) Hélio *\nc) Cloro',
      'Gás nobre?\n( ) Oxigênio\n(x) Hélio\n( ) Cloro',
      'Gás nobre?\nOxigênio\nHélio\nCloro\nResposta: Hélio',
      '1. Gás nobre?\na) Oxigênio\nb) Hélio\nc) Cloro\n\nGabarito\n1-B',
      'Gás nobre? a) Oxigênio b) Hélio c) Cloro Gabarito: b',
    ]) {
      const c = um(t, { tipo: 'associacao', frente: 'Gás nobre?', opcoes: ['Oxigênio', 'Hélio', 'Cloro'], correta: 0 })
      expect([t, c.erros, campos(c.cartao).correta]).toEqual([t, [], 1])
    }
  })

  it('sem gabarito ou sem V/F no texto, recusa', () => {
    expect(um('Gás nobre?\na) Oxigênio\nb) Hélio', { tipo: 'associacao', frente: 'Gás nobre?', opcoes: ['Oxigênio', 'Hélio'], correta: 1 }).erros[0]).toContain('certa')
    expect(um('A Terra é redonda.', { tipo: 'vf', frente: 'A Terra é redonda.', resposta: true }).erros[0]).toContain('verdadeira ou falsa')
  })

  it('lê V/F em vários formatos', () => {
    for (const [t, v] of [
      ['A Terra é redonda. (V)', true],
      ['A Terra é redonda. Verdadeiro', true],
      ['( F ) A Terra é redonda.', false],
      ['A Terra é redonda.\nResposta: falso', false],
      ['1) A Terra é redonda.\n\nGabarito: 1-V', true],
    ] as const) {
      const c = um(t, { tipo: 'vf', frente: 'A Terra é redonda.', resposta: !v })
      expect([t, c.erros, campos(c.cartao).resposta]).toEqual([t, [], v])
    }
  })

  it('lacuna: aceita a palavra marcada e recusa a escolhida pela IA', () => {
    const c = um('A capital da Austrália é [Camberra].', { tipo: 'lacunas', frente: 'A capital da Austrália é ____.', respostas: ['Camberra'] })
    expect(c.erros).toEqual([])
    expect([campos(c.cartao).frente, campos(c.cartao).respostas]).toEqual(['A capital da Austrália é ____.', ['Camberra']])
    expect(um('A capital da Austrália é Camberra.', { tipo: 'lacunas', frente: 'A capital da Austrália é ____.', respostas: ['Camberra'] }).erros.length).toBeGreaterThan(0)
  })

  it('aceita tabela, termo e definição e frase quebrada de PDF', () => {
    const t = '| Brasil | Brasília |\n| Peru | Lima |'
    const r = ler(t, { tipo: 'conceito', frente: 'Brasil', verso: 'Brasília' }, { tipo: 'conceito', frente: 'Peru', verso: 'Lima' })
    expect(r.cartoes.map((c) => c.erros)).toEqual([[], []])
    const q = um('Qual é o maior planeta do\nSistema Solar? Júpiter', { tipo: 'conceito', frente: 'Qual é o maior planeta do Sistema Solar?', verso: 'Júpiter' })
    expect(q.erros).toEqual([])
    expect(campos(q.cartao).frente).toBe('Qual é o maior planeta do Sistema Solar?')
  })

  it('recusa colunas e lista o que não entrou', () => {
    const r = ler('Capítulo 1\n\nCapital do Peru? Lima\n\nPergunta esquecida sem resposta', { tipo: 'conceito', frente: 'Capital do Peru?', verso: 'Lima' })
    expect(r.cartoes[0].erros).toEqual([])
    expect(r.sobras).toEqual(['Capítulo 1', 'Pergunta esquecida sem resposta'])
    expect(um('a b', { tipo: 'colunas', frente: 'a', pares: [] }).erros[0]).toContain('colunas')
  })

  it('lê o plano de um baralho novo', () => {
    const p = lerPlano({ ...resposta(CARTOES), baralho: { titulo: 'Física' } }, 'Minhas perguntas', 'x', { textoExato: TEXTO })
    expect(p.baralho.titulo).toBe('Física')
    expect(p.cartoes.every((c) => !c.erros.length)).toBe(true)
  })

  it('a correção troca pelo id e mantém o que não voltou', () => {
    const frentes = (j: Record<string, unknown>) => (j.cartoes as { id: string; frente: string }[]).map((c) => `${c.id}:${c.frente}`)
    const antes = resposta([{ frente: 'a' }, { frente: 'b' }])
    expect(frentes(juntarRespostas(antes, { cartoes: [{ id: 'c2', frente: 'B2' }] }, new Set(['c2'])))).toEqual(['c1:a', 'c2:B2'])
    // Próximo bloco que repete os ids: são outros cartões.
    expect(frentes(juntarRespostas(antes, { cartoes: [{ id: 'c1', frente: 'z' }] }))).toEqual(['c1:a', 'c2:b', 'c1-2:z'])
    expect(montarCorrecaoExata([{ id: 'c2', erros: ['x'] }])).toContain('exato-1')
  })

  it('a instrução leva o texto, o código e nenhum pedido de variação', () => {
    const i = montarInstrucaoExata({ texto: TEXTO })
    expect(i).toContain(TEXTO)
    expect(i).toContain('exato-1')
    expect(i).not.toMatch(/outrasFrentes|outrasFormas|variantes/)
  })

  it('no estudo: todas as alternativas, sempre visíveis, sem renovação e sem cortar "/"', () => {
    const c = campos(ler(TEXTO, ...CARTOES).cartoes[1].cartao) as CartaoAssociacao
    const s = sortearAlternativas(c)
    expect([...s.opcoes].sort()).toEqual([...c.opcoes].sort())
    expect(s.opcoes[s.correta]).toBe('Hélio')
    expect(frentesSozinhas(c)).toEqual([])
    expect(precisaRenovar(c)).toBe(false)
    expect(formasDoCartao(c, 'km/h')).toEqual(['km/h'])
    const fixa = { ...c, opcoes: ['A', 'B', 'Todas as anteriores'], correta: 2 }
    expect(sortearAlternativas(fixa).opcoes).toEqual(fixa.opcoes)
  })
})
