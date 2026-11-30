import type { Baralho, Tema } from './types'

/** Abaixo disso um tema conta como "poucos cartões", mesmo que esteja na média. */
const POUCOS = 8

/**
 * Primeiro tema (na ordem do plano) que ainda tem poucos cartões: menos que a média
 * por tema e menos de 8. Serve para o "Que tal mais cartões?" depois da primeira
 * sessão de um baralho novo. Sem tema assim (ou com um tema só), não sugere nada.
 */
export function temaComPoucosCartoes(baralho: Pick<Baralho, 'temas' | 'cartoes'>): Tema | undefined {
  if (baralho.temas.length < 2) return undefined
  const conta = new Map(baralho.temas.map((t) => [t.id, 0]))
  for (const c of baralho.cartoes) if (conta.has(c.tema)) conta.set(c.tema, conta.get(c.tema)! + 1)
  const media = [...conta.values()].reduce((a, n) => a + n, 0) / baralho.temas.length
  return baralho.temas.find((t) => {
    const n = conta.get(t.id)!
    return n < media && n < POUCOS
  })
}

/** Por que sugerir mais cartões no fim da sessão (P156), ou nada. */
export type MotivoMaisCartoes = 'acabou' | 'poucos' | 'subir'

export const DIAS_ENTRE_SUGESTOES = 7
const DIA_MS = 24 * 60 * 60 * 1000

/**
 * "Que tal mais cartões?" só quando faz sentido:
 * - acabou: não sobra cartão nunca visto no baralho e a sessão teve 80% ou mais de acerto;
 * - poucos: 1ª sessão de um baralho que a própria pessoa criou com IA, com um tema de poucos cartões;
 * - subir: as últimas respostas pedem um nível acima (`convidaSubir`, em desempenho.ts); veio da tela do baralho (P160).
 * Nunca por tema fraco nem com texto genérico, e no máximo 1 vez por baralho a cada 7 dias.
 */
export function motivoMaisCartoes(p: { respostas: number; acertos: number; nuncaVistosRestantes: number; temaPoucos: boolean; criadoPelaPessoa: boolean; subir?: boolean; ultimaVez?: number; agora?: number }): MotivoMaisCartoes | null {
  const agora = p.agora ?? Date.now()
  if (p.ultimaVez !== undefined && agora - p.ultimaVez < DIAS_ENTRE_SUGESTOES * DIA_MS) return null
  if (p.temaPoucos && p.criadoPelaPessoa) return 'poucos'
  if (p.subir && p.respostas > 0) return 'subir'
  if (p.respostas > 0 && p.nuncaVistosRestantes === 0 && p.acertos / p.respostas >= 0.8) return 'acabou'
  return null
}
