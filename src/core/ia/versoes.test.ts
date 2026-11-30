import { describe, expect, it } from 'vitest'
import type { Baralho, Cartao } from '../types'
import { lerCartaoCorrigido, montarPedidoCorrecao } from './corrigir'
import { ERRO_ENUNCIADO } from './enunciado'
import { montarCorrecao, montarInstrucao, montarInstrucaoFormatacao, montarMaisDoMaterial } from './instrucao'
import { montarPlano } from './plano'
import { cartoesParaRenovar, lerRenovacao, montarRenovacao, precisaRenovar } from './renovar'
import { lerPlano, lerResposta } from './resposta'
import { avisoInstrucao, codigoInstrucao, conferirInstrucao, VERSAO_CORRECAO, VERSAO_INSTRUCAO, VERSAO_PLANO, VERSAO_RENOVACAO } from './versoes'

const baralho: Baralho = { id: 'b', titulo: 'Astronomia', versao: 1, temas: [{ id: 't', nome: 'Planetas' }], cartoes: [] }
const bom = { id: 'c1', tipo: 'associacao', tema: 't', frente: 'Qual é o maior planeta do Sistema Solar?', opcoes: ['Júpiter', 'Saturno', 'Netuno', 'Urano', 'Terra', 'Marte'], correta: 0 }
const dependente = { ...bom, id: 'c2', frente: 'Qual destes planetas é o maior do Sistema Solar?' }
const deProva = { id: 'c3', tipo: 'associacao', tema: 't', frente: 'Assinale a alternativa incorreta sobre Júpiter.', opcoes: ['É gasoso', 'Tem anéis', 'É o menor planeta', 'Tem luas'], correta: 2 }

describe('código da instrução (P161)', () => {
  it('cada instrução leva o seu código e pede que ele volte', () => {
    expect(codigoInstrucao('criar')).toBe(`criar-${VERSAO_INSTRUCAO}`)
    expect(codigoInstrucao('formatar')).toBe(`formatar-${VERSAO_INSTRUCAO}`)
    expect(codigoInstrucao('plano')).toBe(`plano-${VERSAO_PLANO}`)
    expect(codigoInstrucao('renovar')).toBe(`renovar-${VERSAO_RENOVACAO}`)
    expect(codigoInstrucao('corrigir')).toBe(`corrigir-${VERSAO_CORRECAO}`)
    const pede = (texto: string, codigo: string) => expect(texto).toContain(`"instrucao": "${codigo}"`)
    pede(montarInstrucao({ origem: 'tema', assunto: 'Planetas', quantidade: 10, mistura: 'teoria' }), codigoInstrucao('criar'))
    pede(montarMaisDoMaterial({ baralho, mistura: 'teoria' }), codigoInstrucao('criar'))
    pede(montarInstrucaoFormatacao({ texto: 'P: x? R: y' }), codigoInstrucao('formatar'))
    pede(montarPlano({ pedido: 'Astronomia', nivel: 'iniciante' }), codigoInstrucao('plano'))
    pede(montarRenovacao(baralho, 't', [bom as Cartao], { primeiro: true, numero: 1, total: 1 }), codigoInstrucao('renovar'))
    pede(montarPedidoCorrecao(baralho, bom as Cartao), codigoInstrucao('corrigir'))
    pede(montarCorrecao([{ id: 'c1', erros: ['x'] }], undefined, 'plano'), codigoInstrucao('plano'))
    expect(montarCorrecao([{ id: 'c1', erros: ['x'] }])).not.toContain('"instrucao"')
  })

  it('confere o código que voltou', () => {
    expect(conferirInstrucao({ instrucao: codigoInstrucao('criar') })).toEqual({ codigo: codigoInstrucao('criar'), situacao: 'atual' })
    expect(conferirInstrucao({ instrucao: ' Criar-19 ' })).toEqual({ codigo: 'criar-19', situacao: 'antiga' })
    expect(conferirInstrucao({ instrucao: `plano-${VERSAO_PLANO + 1}` }).situacao).toBe('antiga')
    for (const d of [{}, [], null, { instrucao: 20 }, { instrucao: 'qualquer coisa' }, { instrucao: 'outra-3' }]) expect(conferirInstrucao(d)).toEqual({ situacao: 'ausente' })
  })

  it('avisa só quando a resposta não é da instrução atual', () => {
    expect(avisoInstrucao({ codigo: 'criar-20', situacao: 'atual' })).toBeUndefined()
    expect(avisoInstrucao({ codigo: 'criar-12', situacao: 'antiga' })).toContain('instrução antiga')
    expect(avisoInstrucao({ situacao: 'ausente' })).toContain('sem o código')
  })

  it('a leitura devolve a situação e grava o código em cada cartão', () => {
    const r = lerResposta({ instrucao: codigoInstrucao('criar'), cartoes: [bom] }, baralho, undefined, { conferirTamanho: true })
    expect(r.instrucao.situacao).toBe('atual')
    expect(r.cartoes[0].erros).toEqual([])
    expect(r.cartoes[0].cartao.instrucao).toBe(codigoInstrucao('criar'))
    const antiga = lerResposta({ instrucao: 'criar-12', cartoes: [bom] }, baralho)
    expect(antiga.instrucao.situacao).toBe('antiga')
    expect(antiga.cartoes[0].cartao.instrucao).toBe('criar-12')
    // Sem código, o cartão não ganha o campo, nem um que a IA tenha inventado dentro dele.
    const sem = lerResposta({ cartoes: [{ ...bom, instrucao: 'criar-99' }] }, baralho)
    expect(sem.instrucao.situacao).toBe('ausente')
    expect('instrucao' in sem.cartoes[0].cartao).toBe(false)
    expect(lerPlano({ instrucao: codigoInstrucao('plano'), baralho: { titulo: 'Astronomia' }, cartoes: [bom] }, 'astronomia').instrucao.situacao).toBe('atual')
  })
})

describe('enunciado dependente na leitura (P161)', () => {
  it('cartão criado pela IA volta no pedido de correção', () => {
    const r = lerResposta({ instrucao: codigoInstrucao('criar'), cartoes: [bom, dependente] }, baralho, undefined, { conferirTamanho: true })
    expect(r.cartoes[0].erros).toEqual([])
    expect(r.cartoes[1].erros).toEqual([ERRO_ENUNCIADO])
  })

  it('resposta de instrução antiga ou sem código: o cartão entra, como os antigos', () => {
    for (const instrucao of ['criar-12', undefined]) {
      const r = lerResposta({ instrucao, cartoes: [dependente] }, baralho, undefined, { conferirTamanho: true })
      expect(r.cartoes[0].erros).toEqual([])
    }
  })

  it('a IA marcou a questão de prova: passa, e o campo fica como true', () => {
    const r = lerResposta({ instrucao: codigoInstrucao('criar'), cartoes: [{ ...deProva, soComOpcoes: 'true' }, { ...bom, soComOpcoes: false }] }, baralho, undefined, { conferirTamanho: true })
    expect(r.cartoes[0].erros).toEqual([])
    expect((r.cartoes[0].cartao as { soComOpcoes?: boolean }).soComOpcoes).toBe(true)
    expect('soComOpcoes' in r.cartoes[1].cartao).toBe(false)
  })

  it('cartão que a IA marcou com soComOpcoes fica sem outros enunciados', () => {
    const r = lerResposta({ cartoes: [{ ...deProva, soComOpcoes: true, outrasFrentes: ['Qual característica de Júpiter é verdadeira?'] }] }, baralho)
    expect('outrasFrentes' in r.cartoes[0].cartao).toBe(false)
  })

  it('perguntas da própria pessoa: sem erro, e o app marca soComOpcoes', () => {
    const r = lerResposta({ cartoes: [deProva, bom] }, baralho)
    expect(r.cartoes.map((c) => c.erros)).toEqual([[], []])
    expect((r.cartoes[0].cartao as { soComOpcoes?: boolean }).soComOpcoes).toBe(true)
    expect('soComOpcoes' in r.cartoes[1].cartao).toBe(false)
  })

  it('as instruções trazem a regra', () => {
    const regra = '## Enunciado que vale sem as alternativas'
    expect(montarInstrucao({ origem: 'tema', assunto: 'Planetas', quantidade: 10, mistura: 'teoria' })).toContain(regra)
    expect(montarMaisDoMaterial({ baralho, mistura: 'teoria' })).toContain(regra)
    expect(montarInstrucaoFormatacao({ texto: 'P: x? R: y' })).toContain(regra)
    expect(montarPlano({ pedido: 'Astronomia', nivel: 'iniciante' })).toContain(regra)
    const renovacao = montarRenovacao(baralho, 't', [bom as Cartao], { primeiro: true, numero: 1, total: 1 })
    expect(renovacao).toContain(regra)
    expect(renovacao).toContain('nunca "Qual destas frases descreve Coby?"')
    expect(montarPedidoCorrecao(baralho, bom as Cartao)).toContain(regra)
    expect(montarPedidoCorrecao(baralho, { id: 'x', tipo: 'conceito', tema: 't', frente: 'a?', verso: 'b' })).not.toContain(regra)
  })
})

describe('renovar e corrigir o enunciado dependente (P161)', () => {
  const renovado = (c: object) => ({ ...c, renovadoEm: 1, outrasFrentes: ['Outro enunciado?'] }) as Cartao

  it('entra na renovação o cartão sem nenhum enunciado que valha sozinho', () => {
    expect(precisaRenovar(renovado(bom))).toBe(false)
    expect(precisaRenovar({ ...renovado(dependente), outrasFrentes: ['Qual destes é o maior?'] } as Cartao)).toBe(true)
    // Com um enunciado bom, o cartão já funciona sem as alternativas.
    expect(precisaRenovar(renovado(dependente))).toBe(false)
    expect(precisaRenovar({ ...renovado(deProva), outrasFrentes: undefined, soComOpcoes: true } as Cartao)).toBe(false)
    const b = { ...baralho, cartoes: [renovado(bom), { ...renovado(dependente), outrasFrentes: undefined } as Cartao] }
    expect(cartoesParaRenovar(b, 't').map((c) => c.id)).toEqual(['c2'])
  })

  it('renovado que continua dependente volta com erro; o de prova é marcado', () => {
    const antes = [dependente, deProva] as Cartao[]
    const b = { ...baralho, cartoes: antes }
    const r = lerRenovacao(JSON.stringify({ instrucao: codigoInstrucao('renovar'), cartoes: [{ ...dependente, outrasFrentes: ['Que planeta tem a maior massa?'] }, deProva] }), b, antes)
    expect(r.instrucao.situacao).toBe('atual')
    expect(r.renovados[0].erros).toEqual([ERRO_ENUNCIADO])
    expect(r.renovados[1].erros).toEqual([])
    expect((r.renovados[1].cartao as { soComOpcoes?: boolean }).soComOpcoes).toBe(true)
    expect(r.renovados[1].cartao.instrucao).toBe(codigoInstrucao('renovar'))
    expect(precisaRenovar({ ...r.renovados[1].cartao, renovadoEm: 1 })).toBe(false)
  })

  it('questão de prova que só existe com a lista: não entra por causa do enunciado e a IA não a reescreve', () => {
    expect(precisaRenovar({ ...deProva, renovadoEm: 1 } as Cartao)).toBe(false)
    const antes = [deProva] as Cartao[]
    expect(montarRenovacao(baralho, 't', antes, { primeiro: true, numero: 1, total: 1 })).toContain('"soComOpcoes": true')
    // O ChatGPT trocou a pergunta por uma direta e manteve a alternativa incorreta como resposta.
    const resposta = { cartoes: [{ ...deProva, frente: 'Qual é o tamanho de Júpiter?', outrasFrentes: ['Júpiter é de que tamanho?'], opcoes: ['x', 'y'], correta: 0 }] }
    const c = lerRenovacao(JSON.stringify(resposta), { ...baralho, cartoes: antes }, antes).renovados[0]
    expect(c.erros).toEqual([])
    expect(c.cartao).toMatchObject({ frente: deProva.frente, opcoes: deProva.opcoes, correta: deProva.correta, soComOpcoes: true })
    expect('outrasFrentes' in c.cartao).toBe(false)
  })

  it('cartão que já existe e só dá para perguntar com a lista: a IA pode marcar soComOpcoes', () => {
    const regra = 'Vale o mesmo para o cartão que já existe'
    expect(montarRenovacao(baralho, 't', [bom as Cartao], { primeiro: true, numero: 1, total: 1 })).toContain(regra)
    expect(montarPedidoCorrecao(baralho, bom as Cartao)).toContain(regra)
    expect(montarInstrucao({ origem: 'tema', assunto: 'Planetas', quantidade: 10, mistura: 'teoria' })).not.toContain(regra)
    expect(montarPlano({ pedido: 'Astronomia', nivel: 'iniciante' })).toContain('Fora dessa exceção, não use "soComOpcoes".')
  })

  it('o pedido de renovação e o de correção não levam o código gravado no cartão', () => {
    const c = { ...bom, instrucao: 'criar-12' } as Cartao
    expect(montarRenovacao(baralho, 't', [c], { primeiro: true, numero: 1, total: 1 })).not.toContain('criar-12')
    expect(montarPedidoCorrecao(baralho, c)).not.toContain('criar-12')
  })

  it('correção: lê o código de dentro do cartão e recusa enunciado dependente', () => {
    const original = dependente as Cartao
    const ok = lerCartaoCorrigido(JSON.stringify({ ...bom, id: 'c2', instrucao: codigoInstrucao('corrigir') }), baralho, original)
    expect(ok.erros).toEqual([])
    expect(ok.instrucao.situacao).toBe('atual')
    expect(ok.cartao.instrucao).toBe(codigoInstrucao('corrigir'))
    const ruim = lerCartaoCorrigido(JSON.stringify({ ...dependente, instrucao: codigoInstrucao('corrigir') }), baralho, original)
    expect(ruim.erros).toEqual([ERRO_ENUNCIADO])
    const semCodigo = lerCartaoCorrigido(JSON.stringify(dependente), baralho, original)
    expect(semCodigo.erros).toEqual([])
    expect(semCodigo.instrucao.situacao).toBe('ausente')
    expect(lerCartaoCorrigido(JSON.stringify(deProva), baralho, deProva as Cartao).erros).toEqual([])
  })
})
