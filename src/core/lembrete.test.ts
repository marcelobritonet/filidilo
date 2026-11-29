import { describe, expect, it } from 'vitest'
import type { Estado } from './db'
import { fimDeAmanha, lerLembrete, linkGoogleAgenda, montarIcs, paraRevisar, proximoDia, voltamAmanha } from './lembrete'
import type { Baralho } from './types'

const AGORA = new Date(2026, 10, 29, 10, 30).getTime() // 29/11/2026, 10h30 local
const H = 3600000

const baralho = (id: string, n: number, arquivados: number[] = []): Baralho =>
  ({ id, titulo: id.toUpperCase(), versao: 1, temas: [], cartoes: Array.from({ length: n }, (_, i) => ({ id: `c${i}`, tipo: 'conceito', tema: 't', frente: 'f', verso: 'v', ...(arquivados.includes(i) ? { arquivadoEm: 1 } : {}) })) }) as never

const estado = (id: string, due: number): [string, Estado] => [id, { id, fsrs: { due: new Date(due) }, ultimaNota: 3, ultimaData: 0, acertos: 1, erros: 0 } as never]

describe('paraRevisar', () => {
  it('conta só cartões já estudados e vencidos, o baralho com mais primeiro', () => {
    const estados = new Map([estado('a/c0', AGORA - H), estado('a/c1', AGORA + H), estado('b/c0', AGORA - H), estado('b/c1', AGORA - 1), estado('b/c2', AGORA)])
    const r = paraRevisar([baralho('a', 3), baralho('b', 3)], estados, AGORA)
    expect(r.total).toBe(4)
    expect(r.porBaralho).toEqual([
      { id: 'b', titulo: 'B', n: 3 },
      { id: 'a', titulo: 'A', n: 1 },
    ])
  })

  it('não conta cartão nunca visto nem arquivado', () => {
    const estados = new Map([estado('a/c1', AGORA - H)])
    expect(paraRevisar([baralho('a', 3, [1])], estados, AGORA).total).toBe(0)
  })
})

describe('voltamAmanha', () => {
  it('conta os estudados que vencem até o fim de amanhã', () => {
    const estados = new Map([estado('a/c0', AGORA + H), estado('a/c1', fimDeAmanha(AGORA)), estado('a/c2', fimDeAmanha(AGORA) + 1)])
    expect(voltamAmanha(baralho('a', 4), estados, AGORA)).toBe(2)
  })
})

describe('lembrete na agenda', () => {
  it('começa hoje se a hora ainda não passou; senão amanhã', () => {
    expect(proximoDia(13, AGORA).getDate()).toBe(29)
    expect(proximoDia(9, AGORA).getDate()).toBe(30)
  })

  it('.ics diário, com alerta e hora local', () => {
    const ics = montarIcs(9, 'https://filidilo.britin.workers.dev/?de=lembrete', AGORA)
    expect(ics).toContain('DTSTART:20261130T090000\r\n')
    expect(ics).toContain('DTEND:20261130T091500\r\n')
    expect(ics).toContain('RRULE:FREQ=DAILY')
    expect(ics).toContain('BEGIN:VALARM')
    expect(ics).toContain('URL:https://filidilo.britin.workers.dev/?de=lembrete')
    expect(ics).toMatch(/DESCRIPTION:Uma sessão curta[^\r]*\\nhttps:/)
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n') && ics.endsWith('END:VCALENDAR\r\n')).toBe(true)
  })

  it('link do Google Agenda com repetição diária', () => {
    const u = new URL(linkGoogleAgenda(13, 'https://x/?de=lembrete', AGORA))
    expect(u.hostname).toBe('calendar.google.com')
    expect(u.searchParams.get('dates')).toBe('20261129T130000/20261129T131500')
    expect(u.searchParams.get('recur')).toBe('RRULE:FREQ=DAILY')
    expect(u.searchParams.get('details')).toContain('https://x/?de=lembrete')
  })

  it('lê o lembrete guardado e recusa valores estranhos', () => {
    expect(lerLembrete('{"hora":9,"agenda":"google","em":"2026-11-29"}')).toEqual({ hora: 9, agenda: 'google', em: '2026-11-29' })
    expect(lerLembrete('{"hora":30,"agenda":"google","em":"x"}')).toBeNull()
    expect(lerLembrete('{"hora":9,"agenda":"outra","em":"x"}')).toBeNull()
    expect(lerLembrete('não é json')).toBeNull()
    expect(lerLembrete(null)).toBeNull()
  })
})
