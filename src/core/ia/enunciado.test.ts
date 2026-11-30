import { describe, expect, it } from 'vitest'
import type { CartaoAssociacao } from '../types'
import { certaDepende, enunciadoDepende, ERRO_CERTA_DEPENDE, ERRO_ENUNCIADO, frentesSozinhas, marcarSoComOpcoes, problemasDeEnunciado, valeSemAlternativas } from './enunciado'
import { EXEMPLOS } from './instrucao'
import { EXEMPLO_PLANO } from './plano'

const cartao = (p: Partial<CartaoAssociacao> = {}): CartaoAssociacao => ({
  id: 'c1', tipo: 'associacao', tema: 't', frente: 'Qual é o maior planeta do Sistema Solar?', opcoes: ['Júpiter', 'Saturno', 'Netuno', 'Urano'], correta: 0, ...p,
})

describe('enunciado que depende das alternativas (P161)', () => {
  it.each([
    'Qual das alternativas descreve a mitose?',
    'Qual alternativa traz a capital da França?',
    'Qual das opções abaixo é um gás nobre?',
    'Qual destes planetas é o maior?',
    'Quais dessas substâncias são ácidas?',
    'Qual dos seguintes animais é um mamífero?',
    'Qual destas frases descreve Coby?',
    'Assinale a alternativa correta sobre a Revolução Francesa.',
    'Marque a opção incorreta.',
    'Sobre a fotossíntese, é correto afirmar que:',
    'Todos os animais abaixo são mamíferos, exceto:',
    'Qual NÃO é um gás nobre?',
    'Qual destes não é um planeta?',
    'Qual planeta não pertence ao grupo dos gasosos?',
    'Qual é a incorreta?',
    'Dentre as seguintes leis, qual trata da inércia?',
    'Indique a afirmação verdadeira sobre o DNA.',
    'Considere as afirmações a seguir:',
  ])('depende: %s', (t) => expect(enunciadoDepende(t)).toBe(true))

  it.each([
    'Qual é o maior planeta do Sistema Solar?',
    'Qual das duas luas de Marte é a maior?',
    'Qual dos planetas gasosos tem o maior sistema de anéis?',
    'O que acontece com um corpo quando a força resultante sobre ele é nula?',
    'Por que a Lua não tem atmosfera?',
    'Qual é uma fonte de energia alternativa ao petróleo?',
    'Em finanças, o que é uma opção de compra?',
    'A que temperatura, abaixo de zero, o mercúrio congela?',
    'O que veio a seguir à queda da Bastilha, em 1789?',
    'Que frase ficou famosa com Neil Armstrong na Lua?',
    'Todos os metais, exceto o mercúrio, são sólidos a 25 °C. Qual o estado do mercúrio?',
    'Quem não tinha direito a voto na Constituição de 1824?',
    'Como se chama o processo em que a planta usa luz para produzir glicose?',
  ])('vale sozinho: %s', (t) => expect(enunciadoDepende(t)).toBe(false))

  it('resposta que cita as outras opções', () => {
    for (const t of ['Todas as anteriores', 'Nenhuma das alternativas', 'A e B', 'Apenas I e III', 'As duas primeiras', 'Todas as alternativas acima']) expect(certaDepende(t)).toBe(true)
    for (const t of ['Júpiter', 'Mantém a velocidade, parado ou em linha reta', 'Todas as células têm membrana', 'Vitamina A e ferro', 'Nenhuma força resultante']) expect(certaDepende(t)).toBe(false)
  })

  it('os exemplos das instruções valem sem as alternativas', () => {
    for (const c of [...EXEMPLOS.cartoes, ...EXEMPLO_PLANO.cartoes]) {
      expect(problemasDeEnunciado(c)).toEqual([])
      expect(valeSemAlternativas(c)).toBe(true)
    }
  })
})

describe('frentesSozinhas', () => {
  it('só os enunciados que valem sem as alternativas', () => {
    const c = cartao({ frente: 'Qual destes planetas é o maior?', outrasFrentes: ['Que planeta tem a maior massa do Sistema Solar?', 'Assinale o maior planeta.'] })
    expect(frentesSozinhas(c)).toEqual(['Que planeta tem a maior massa do Sistema Solar?'])
    expect(valeSemAlternativas(c)).toBe(true)
  })

  it('sem nenhum, com soComOpcoes ou com resposta que cita as opções: nunca perde as alternativas', () => {
    expect(valeSemAlternativas(cartao({ frente: 'Assinale a alternativa incorreta.' }))).toBe(false)
    expect(frentesSozinhas(cartao({ soComOpcoes: true }))).toEqual([])
    expect(frentesSozinhas(cartao({ opcoes: ['Júpiter', 'Saturno', 'Todas as anteriores'], correta: 2 }))).toEqual([])
    expect(frentesSozinhas(cartao({ outrasFormas: ['A e B'] }))).toEqual([])
  })

  it('os outros tipos não mudam', () => {
    expect(valeSemAlternativas({ id: 'c', tipo: 'conceito', tema: 't', frente: 'Qual das alternativas?', verso: 'x' })).toBe(true)
  })
})

describe('problemasDeEnunciado e marcarSoComOpcoes', () => {
  it('um enunciado dependente já é problema, mesmo com outro bom', () => {
    expect(problemasDeEnunciado(cartao({ outrasFrentes: ['Qual destes é o maior planeta?'] }))).toEqual([ERRO_ENUNCIADO])
    expect(problemasDeEnunciado(cartao({ opcoes: ['Júpiter', 'Saturno', 'Nenhuma das anteriores'], correta: 2 }))).toEqual([ERRO_CERTA_DEPENDE])
    expect(problemasDeEnunciado(cartao())).toEqual([])
  })

  it('cartão marcado com soComOpcoes passa', () => {
    expect(problemasDeEnunciado(cartao({ frente: 'Assinale a incorreta.', soComOpcoes: true }))).toEqual([])
  })

  it('marca só o cartão sem nenhum enunciado que valha sozinho', () => {
    expect(marcarSoComOpcoes(cartao({ frente: 'Assinale a alternativa incorreta.' })).soComOpcoes).toBe(true)
    expect(marcarSoComOpcoes(cartao()).soComOpcoes).toBeUndefined()
    expect(marcarSoComOpcoes(cartao({ frente: 'Assinale o maior planeta.', outrasFrentes: ['Qual é o maior planeta?'] })).soComOpcoes).toBeUndefined()
  })
})
