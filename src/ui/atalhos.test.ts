import { describe, expect, it } from 'vitest'
import { lerTecla } from './atalhos'

describe('lerTecla', () => {
  it('espaço e Enter seguem; números escolhem; N é não sei', () => {
    expect(lerTecla({ key: ' ' })).toEqual({ tipo: 'principal' })
    expect(lerTecla({ key: 'Enter' })).toEqual({ tipo: 'principal' })
    expect(lerTecla({ key: '3' })).toEqual({ tipo: 'numero', n: 3 })
    expect(lerTecla({ key: 'N' })).toEqual({ tipo: 'naoSei' })
  })

  it('ignora outras teclas e combinações', () => {
    expect(lerTecla({ key: '0' })).toBeNull()
    expect(lerTecla({ key: 'a' })).toBeNull()
    expect(lerTecla({ key: '1', ctrlKey: true })).toBeNull()
    expect(lerTecla({ key: 'n', metaKey: true })).toBeNull()
  })
})
