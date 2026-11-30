import { describe, expect, it } from 'vitest'
import { normalizarNivel } from './types'
import { convidaSubir, decidir, MINIMO } from './desempenho'
import type { Nota } from './db'

const n = (q: number, nota: Nota) => Array.from({ length: q }, () => nota)

describe('sugestão de nível pelo desempenho recente', () => {
  it('poucas respostas: não sugere nada', () => {
    const a = decidir(n(MINIMO - 1, 1), 'bastante')
    expect(a.sugestao).toBe('manter')
    expect(a.nivel).toBe('bastante')
  })

  it('errou demais: sugere um nível abaixo', () => {
    const a = decidir([...n(10, 1), ...n(5, 3)], 'bastante')
    expect(a.sugestao).toBe('descer')
    expect(a.nivel).toBe('nocoes')
  })

  it('acertou quase tudo e a maioria veio fácil: sugere subir', () => {
    const a = decidir([...n(12, 4), ...n(3, 3)], 'nocoes')
    expect(a.sugestao).toBe('subir')
    expect(a.nivel).toBe('bastante')
  })

  it('acertou bem mas sem ser fácil: mantém', () => {
    const a = decidir([...n(10, 3), ...n(5, 4)], 'nocoes')
    expect(a.sugestao).toBe('manter')
  })

  it('no limite de baixo não desce; no de cima não sobe', () => {
    expect(decidir(n(20, 1), 'zero')).toMatchObject({ sugestao: 'manter', nivel: 'zero' })
    expect(decidir(n(20, 4), 'extremo')).toMatchObject({ sugestao: 'manter', nivel: 'extremo' })
  })

  it('sem nível no baralho: não sugere', () => {
    expect(decidir(n(20, 1), undefined).sugestao).toBe('manter')
  })

  it('nível antigo, já convertido, desce a partir do novo valor', () => {
    expect(decidir(n(20, 1), normalizarNivel('avancado'))).toMatchObject({ sugestao: 'descer', nivel: 'nocoes' })
  })

  it('convite da tela do baralho segue a mesma régua (caso visto: 52% de acerto nas últimas 25)', () => {
    // Cartões acertados no fim (última nota boa) mas com muitos erros no caminho: não convida a subir.
    const recentes = [...n(13, 3), ...n(12, 1)]
    expect(convidaSubir(decidir(recentes, 'bastante'), 'bastante')).toBe(false)
    expect(decidir(recentes, 'bastante').sugestao).toBe('descer')
  })

  it('convite: acertou quase tudo com maioria fácil, com ou sem nível; no topo não convida', () => {
    const bom = [...n(12, 4), ...n(3, 3)]
    expect(convidaSubir(decidir(bom, 'nocoes'), 'nocoes')).toBe(true)
    expect(convidaSubir(decidir(bom, undefined), undefined)).toBe(true)
    expect(convidaSubir(decidir(bom, 'extremo'), 'extremo')).toBe(false)
    expect(convidaSubir(decidir(n(MINIMO - 1, 4), 'nocoes'), 'nocoes')).toBe(false)
  })
})
