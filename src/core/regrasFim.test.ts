import { describe, expect, it } from 'vitest'
import { deveOferecerLembrete, lerOfertaLembrete } from './lembrete'
import { motivoMaisCartoes } from './sugestao'

const DIA = 24 * 60 * 60 * 1000
const agora = Date.UTC(2026, 10, 30, 12)

describe('deveOferecerLembrete (P156)', () => {
  it('não oferece no 1º dia de estudo', () => expect(deveOferecerLembrete(1, null, false, agora)).toBe(false))
  it('oferece a partir do 2º dia', () => expect(deveOferecerLembrete(2, null, false, agora)).toBe(true))
  it('nunca com o lembrete criado', () => expect(deveOferecerLembrete(5, null, true, agora)).toBe(false))
  it('espera 7 dias entre ofertas', () => {
    expect(deveOferecerLembrete(3, { vezes: 1, ultima: agora - 6 * DIA }, false, agora)).toBe(false)
    expect(deveOferecerLembrete(3, { vezes: 1, ultima: agora - 7 * DIA }, false, agora)).toBe(true)
  })
  it('para depois de 3 ofertas', () => expect(deveOferecerLembrete(9, { vezes: 3, ultima: agora - 30 * DIA }, false, agora)).toBe(false))
  it('lê o guardado com segurança', () => {
    expect(lerOfertaLembrete('{"vezes":1,"ultima":5}')).toEqual({ vezes: 1, ultima: 5 })
    expect(lerOfertaLembrete('lixo')).toBeNull()
    expect(lerOfertaLembrete(null)).toBeNull()
  })
})

describe('motivoMaisCartoes (P156)', () => {
  const base = { respostas: 10, acertos: 9, nuncaVistosRestantes: 0, temaPoucos: false, criadoPelaPessoa: false, agora }
  it('baralho acabou e acertou 80% ou mais', () => expect(motivoMaisCartoes(base)).toBe('acabou'))
  it('não sugere se ainda há cartões nunca vistos', () => expect(motivoMaisCartoes({ ...base, nuncaVistosRestantes: 3 })).toBeNull())
  it('não sugere com menos de 80% de acerto', () => expect(motivoMaisCartoes({ ...base, acertos: 7 })).toBeNull())
  it('tema com poucos cartões só em baralho criado pela pessoa', () => {
    const poucos = { ...base, nuncaVistosRestantes: 5, temaPoucos: true }
    expect(motivoMaisCartoes({ ...poucos, criadoPelaPessoa: true })).toBe('poucos')
    expect(motivoMaisCartoes(poucos)).toBeNull()
  })
  it('no máximo 1 vez a cada 7 dias por baralho', () => {
    expect(motivoMaisCartoes({ ...base, ultimaVez: agora - 2 * DIA })).toBeNull()
    expect(motivoMaisCartoes({ ...base, ultimaVez: agora - 7 * DIA })).toBe('acabou')
  })
  it('subir de nível vem antes de "acabou", depois de "poucos"', () => {
    expect(motivoMaisCartoes({ ...base, subir: true })).toBe('subir')
    expect(motivoMaisCartoes({ ...base, nuncaVistosRestantes: 4, subir: true })).toBe('subir')
    expect(motivoMaisCartoes({ ...base, temaPoucos: true, criadoPelaPessoa: true, subir: true })).toBe('poucos')
    expect(motivoMaisCartoes({ ...base, subir: true, ultimaVez: agora - DIA })).toBeNull()
  })
  it('sem respostas, nada', () => expect(motivoMaisCartoes({ ...base, respostas: 0, acertos: 0 })).toBeNull())
})
