import { db } from './db'
import { desmarcarBaralho, marcarBaralhoExcluido } from './excluidos'
import type { Baralho, Cartao } from './types'

/** Marcas que são escolha de quem estuda, não conteúdo do cartão. */
export const marcasPessoais = (c: Cartao): Pick<Cartao, 'arquivadoEm' | 'favoritoEm'> => ({
  ...(c.arquivadoEm && { arquivadoEm: c.arquivadoEm }),
  ...(c.favoritoEm && { favoritoEm: c.favoritoEm }),
})

/** Baralho de exemplo que versões até a v3.42 instalavam na primeira abertura. */
export const ID_EXEMPLO = 'one-piece'
const MARCA_RETIRADO = 'exemplo-retirado'
const CARTAO_DO_EXEMPLO = /^op-[tlm]-\d{2}$/

/**
 * Uma vez por aparelho: apaga o baralho de exemplo se a pessoa nunca o usou (nada estudado, nada
 * mudado) e a sincronização está desligada. Apaga só aqui, sem marca de exclusão, para não tirar o
 * baralho de outro aparelho onde ele foi estudado. Devolve se apagou.
 */
export async function retirarExemploNaoUsado(syncLigada: boolean): Promise<boolean> {
  return db.transaction('rw', [db.baralhos, db.meta, db.estados, db.revisoes, db.sessoes], async () => {
    if (await db.meta.get(MARCA_RETIRADO)) return false
    await db.meta.put({ chave: MARCA_RETIRADO, valor: String(Date.now()) })
    const b = await db.baralhos.get(ID_EXEMPLO)
    if (!b || syncLigada || !(await db.meta.get(`semeado:${ID_EXEMPLO}`))) return false
    if (b.titulo !== 'One Piece' || b.arquivadoEm) return false
    if (b.cartoes.some((c) => !CARTAO_DO_EXEMPLO.test(c.id) || c.editado || c.arquivadoEm || c.favoritoEm)) return false
    const prefixo = `${ID_EXEMPLO}/`
    if (await db.estados.where('id').startsWith(prefixo).count()) return false
    if (await db.revisoes.filter((r) => r.cartao.startsWith(prefixo)).count()) return false
    if (await db.sessoes.filter((s) => s.baralho === ID_EXEMPLO).count()) return false
    await db.baralhos.delete(ID_EXEMPLO)
    return true
  })
}

export const CHAVE_ORDEM = 'ordem-baralhos'
/** Quando a ordem foi escolhida: ao juntar dois aparelhos, a ordem mais recente vence. */
export const CHAVE_ORDEM_EM = 'ordem-baralhos-em'

/**
 * Ordem da lista. Sem ordem salva, alfabética. Com ordem, os baralhos que não estão nela
 * (criados, recebidos ou duplicados depois) vêm no topo, os mais novos primeiro; depois os da ordem.
 */
export function aplicarOrdem(baralhos: Baralho[], ordem: string[] | null): Baralho[] {
  const alfabetica = [...baralhos].sort((a, z) => a.titulo.localeCompare(z.titulo, 'pt-BR'))
  if (!ordem) return alfabetica
  const pos = new Map(ordem.map((id, i) => [id, i]))
  const novos = alfabetica.filter((b) => !pos.has(b.id)).sort((a, z) => (z.criadoEm ?? 0) - (a.criadoEm ?? 0))
  const ordenados = alfabetica.filter((b) => pos.has(b.id)).sort((a, z) => pos.get(a.id)! - pos.get(z.id)!)
  return [...novos, ...ordenados]
}

export async function lerOrdem(): Promise<string[] | null> {
  const m = await db.meta.get(CHAVE_ORDEM)
  try {
    const v = m && JSON.parse(m.valor)
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : null
  } catch {
    return null
  }
}

export const listar = async () => aplicarOrdem(await db.baralhos.toArray(), await lerOrdem())

/** Grava a ordem escolhida pela pessoa (só deste aparelho). Ids que não existem ficam de fora. */
export async function ordenar(ids: string[]): Promise<void> {
  const existem = new Set(await db.baralhos.toCollection().primaryKeys())
  const ordem = [...new Set(ids)].filter((id) => existem.has(id))
  // Quem não foi citado (ex.: arquivados) vai para o fim, para não voltar ao topo como novo.
  const resto = (await db.baralhos.toArray()).filter((b) => !ordem.includes(b.id)).sort((a, z) => a.titulo.localeCompare(z.titulo, 'pt-BR'))
  await gravarOrdem([...ordem, ...resto.map((b) => b.id)], Date.now())
}

export async function gravarOrdem(ids: string[], em: number): Promise<void> {
  await db.meta.bulkPut([
    { chave: CHAVE_ORDEM, valor: JSON.stringify(ids) },
    { chave: CHAVE_ORDEM_EM, valor: String(em) },
  ])
}

export async function lerOrdemEm(): Promise<number> {
  const n = Number((await db.meta.get(CHAVE_ORDEM_EM))?.valor)
  return Number.isFinite(n) ? n : 0
}

export const obter = (id: string) => db.baralhos.get(id)

export async function salvar(b: Baralho): Promise<Baralho> {
  const novo = { ...b, atualizadoEm: Date.now(), criadoEm: b.criadoEm ?? Date.now() }
  await db.baralhos.put(novo)
  return novo
}

/** Id legível e único: "fisica-1-k3x9". */
export function novoId(titulo: string): string {
  const slug = titulo
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 30)
  return `${slug || 'baralho'}-${Math.random().toString(36).slice(2, 6)}`
}

export async function criar(titulo: string): Promise<Baralho> {
  const t = titulo.trim() || 'Novo baralho'
  return salvar({ id: novoId(t), titulo: t, versao: 1, temas: [{ id: 'geral', nome: 'Geral' }], cartoes: [] })
}

/** Copia temas e cartões, sem o progresso. */
export async function duplicar(id: string): Promise<Baralho> {
  const b = await obter(id)
  if (!b) throw new Error('Baralho não encontrado')
  const titulo = `Cópia de ${b.titulo}`
  return salvar({ ...structuredClone(b), id: novoId(titulo), titulo, criadoEm: undefined })
}

/** Exclui o baralho e devolve o objeto, para permitir desfazer. O progresso fica guardado. */
export async function excluir(id: string): Promise<Baralho | undefined> {
  const b = await obter(id)
  await db.baralhos.delete(id)
  await marcarBaralhoExcluido(id)
  return b
}

/** Tira o baralho da lista principal sem apagar nada (cartões e progresso ficam). */
export const arquivar = (b: Baralho) => salvar({ ...b, arquivadoEm: Date.now() })

export const desarquivar = (b: Baralho) => salvar({ ...b, arquivadoEm: undefined })

/** Desfaz a exclusão. Conta como mexido agora, para vencer a exclusão que outro aparelho já tenha recebido. */
export async function restaurar(b: Baralho): Promise<void> {
  await db.baralhos.put({ ...b, atualizadoEm: Date.now() })
  await desmarcarBaralho(b.id)
}
