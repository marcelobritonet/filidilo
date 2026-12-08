import { describe, expect, it } from 'vitest'
import type { Baralho } from '../types'
import { CARTOES_POR_PEDIDO, EXEMPLOS, jsonCompacto, montarInstrucao, montarInstrucaoFormatacao, montarMaisDoMaterial } from './instrucao'
import { EXEMPLO_PLANO, montarPlano } from './plano'

const baralho: Baralho = { id: 'b', titulo: 'Física', versao: 1, temas: [{ id: 't', nome: 'Dinâmica' }], cartoes: [] }
const criar = montarInstrucao({ origem: 'tema', assunto: 'x', quantidade: CARTOES_POR_PEDIDO, mistura: 'misto' })
const plano = montarPlano({ pedido: 'x' })
const mais = montarMaisDoMaterial({ baralho, mistura: 'misto' })
const formatar = montarInstrucaoFormatacao({ texto: 'P: x? R: y' })

describe('JSON sem recuo (P163)', () => {
  it('é o mesmo conteúdo, com um cartão por linha', () => {
    for (const e of [EXEMPLOS, EXEMPLO_PLANO]) {
      const t = jsonCompacto(e)
      expect(JSON.parse(t)).toEqual(JSON.parse(JSON.stringify(e)))
      expect(t.split('\n').filter((l) => l.startsWith('{"id"'))).toHaveLength(e.cartoes.length)
      expect(t).not.toMatch(/^ /m)
    }
  })

  it('as instruções que criam cartões pedem o formato', () => {
    for (const t of [criar, plano, mais, formatar]) expect(t).toContain('JSON compacto, sem recuo')
    expect(mais).not.toContain('como no exemplo')
  })
})

describe('explicação (P166)', () => {
  it('a regra vai onde a IA cria os cartões, não nas perguntas da própria pessoa', () => {
    for (const t of [criar, plano, mais]) expect(t).toContain('## Explicação')
    expect(formatar).not.toContain('## Explicação')
    expect(formatar).toContain('"explicacao" (curta, opcional)')
  })

  it('os exemplos seguem o limite de 30 palavras', () => {
    const textos = [...EXEMPLOS.cartoes, ...EXEMPLO_PLANO.cartoes].flatMap((c) => [c.explicacao, ...(c.tipo === 'vf' ? (c.variantes ?? []).map((v) => v.explicacao) : [])])
    for (const t of textos) if (t) expect(t.split(/\s+/).length, t).toBeLessThanOrEqual(30)
  })
})

describe('quantidade por pedido (P165)', () => {
  it('30 cartões, também na sugestão da IA com arquivo', () => {
    expect(criar).toContain('Crie 30 cartões.')
    expect(montarInstrucao({ origem: 'arquivo', quantidade: CARTOES_POR_PEDIDO, mistura: 'misto' })).toContain('N entre 10 e 30')
  })
})
