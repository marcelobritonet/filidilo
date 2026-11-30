import { ativos as cartoesAtivos } from './cartoes'
import type { Estado } from './db'
import { chave, vencido } from './srs'
import type { Baralho } from './types'

/** Cartões já estudados que estão vencidos agora, por baralho (o que mais tem primeiro). */
export interface ParaRevisar {
  total: number
  porBaralho: { id: string; titulo: string; n: number }[]
}

export function paraRevisar(baralhos: Baralho[], estados: Map<string, Estado>, agora = Date.now()): ParaRevisar {
  const porBaralho = baralhos
    .map((b) => ({
      id: b.id,
      titulo: b.titulo,
      n: cartoesAtivos(b).filter((c) => {
        const e = estados.get(chave(b.id, c.id))
        return !!e && vencido(e, agora)
      }).length,
    }))
    .filter((b) => b.n > 0)
    .sort((a, b) => b.n - a.n)
  return { total: porBaralho.reduce((s, b) => s + b.n, 0), porBaralho }
}

/** Fim do dia de amanhã, na hora local (23:59:59.999). */
export function fimDeAmanha(agora: number): number {
  const d = new Date(agora)
  d.setDate(d.getDate() + 1)
  d.setHours(23, 59, 59, 999)
  return d.getTime()
}

/** Cartões já estudados do baralho que estarão prontos para revisar até o fim de amanhã. */
export function voltamAmanha(b: Baralho, estados: Map<string, Estado>, agora = Date.now()): number {
  const limite = fimDeAmanha(agora)
  return cartoesAtivos(b).filter((c) => {
    const e = estados.get(chave(b.id, c.id))
    return !!e && new Date(e.fsrs.due).getTime() <= limite
  }).length
}

/** Horários oferecidos para o lembrete. Os picos de estudo são às 9h e de 13h a 15h (leitura de 29/11/2026). */
export const HORAS_LEMBRETE = [8, 9, 13, 20] as const
export const HORA_PADRAO = 9

const TITULO = 'Estudar no Filidilo'
const dois = (n: number) => String(n).padStart(2, '0')
const dataLocal = (d: Date) => `${d.getFullYear()}${dois(d.getMonth() + 1)}${dois(d.getDate())}`
const dataUtc = (d: Date) => `${d.getUTCFullYear()}${dois(d.getUTCMonth() + 1)}${dois(d.getUTCDate())}T${dois(d.getUTCHours())}${dois(d.getUTCMinutes())}${dois(d.getUTCSeconds())}Z`

/** Próximo dia em que o horário ainda não passou (hoje, se der tempo; senão amanhã). */
export function proximoDia(hora: number, agora: number): Date {
  const d = new Date(agora)
  d.setHours(hora, 0, 0, 0)
  if (d.getTime() <= agora) d.setDate(d.getDate() + 1)
  return d
}

/** Texto do evento na agenda: o que fazer e o endereço do app. */
export const descricaoLembrete = (url: string) => `Uma sessão curta mantém a ofensiva e traz de volta os cartões que estão para revisar.\n${url}`

/**
 * Arquivo .ics com um evento de 15 minutos que se repete todo dia, com alerta na hora.
 * Hora "flutuante" (sem fuso): a agenda usa a hora local do aparelho, mesmo se a pessoa viajar.
 */
export function montarIcs(hora: number, url: string, agora = Date.now()): string {
  const dia = dataLocal(proximoDia(hora, agora))
  const esc = (t: string) => t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Filidilo//Lembrete//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:lembrete-${agora}@filidilo`,
    `DTSTAMP:${dataUtc(new Date(agora))}`,
    `DTSTART:${dia}T${dois(hora)}0000`,
    `DTEND:${dia}T${dois(hora)}1500`,
    'RRULE:FREQ=DAILY',
    `SUMMARY:${esc(TITULO)}`,
    `DESCRIPTION:${esc(descricaoLembrete(url))}`,
    `URL:${url}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(TITULO)}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

/** Link que abre o Google Agenda com o evento diário já preenchido (a pessoa só confirma). */
export function linkGoogleAgenda(hora: number, url: string, agora = Date.now()): string {
  const dia = dataLocal(proximoDia(hora, agora))
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: TITULO,
    dates: `${dia}T${dois(hora)}0000/${dia}T${dois(hora)}1500`,
    details: descricaoLembrete(url),
    recur: 'RRULE:FREQ=DAILY',
  })
  return `https://calendar.google.com/calendar/render?${p}`
}

/** O que fica guardado no aparelho: o horário escolhido, para não oferecer o lembrete de novo. */
export interface LembreteGuardado {
  hora: number
  agenda: 'google' | 'arquivo'
  em: string
}

export function lerLembrete(valor: string | null): LembreteGuardado | null {
  try {
    const l = JSON.parse(valor ?? 'null') as Partial<LembreteGuardado> | null
    if (!l || typeof l.hora !== 'number' || l.hora < 0 || l.hora > 23 || (l.agenda !== 'google' && l.agenda !== 'arquivo') || typeof l.em !== 'string') return null
    return { hora: l.hora, agenda: l.agenda, em: l.em }
  } catch {
    return null
  }
}

/** Convite "Me lembrar todo dia" no fim da sessão (P156): quantas vezes já apareceu e quando. */
export interface OfertaLembrete {
  vezes: number
  ultima: number
}

export const DIAS_ENTRE_OFERTAS_LEMBRETE = 7
export const MAX_OFERTAS_LEMBRETE = 3
const DIA_MS = 24 * 60 * 60 * 1000

/**
 * Oferecer o lembrete no fim da sessão? Só a partir do 2º dia de estudo (quem voltou num outro dia),
 * no máximo 1 vez a cada 7 dias e 3 vezes no total, e nunca com o lembrete já criado.
 */
export function deveOferecerLembrete(diasEstudados: number, oferta: OfertaLembrete | null, temLembrete: boolean, agora = Date.now()): boolean {
  if (temLembrete || diasEstudados < 2) return false
  if (!oferta) return true
  return oferta.vezes < MAX_OFERTAS_LEMBRETE && agora - oferta.ultima >= DIAS_ENTRE_OFERTAS_LEMBRETE * DIA_MS
}

export function lerOfertaLembrete(valor: string | null): OfertaLembrete | null {
  try {
    const o = JSON.parse(valor ?? 'null') as Partial<OfertaLembrete> | null
    return o && typeof o.vezes === 'number' && typeof o.ultima === 'number' ? { vezes: o.vezes, ultima: o.ultima } : null
  } catch {
    return null
  }
}
