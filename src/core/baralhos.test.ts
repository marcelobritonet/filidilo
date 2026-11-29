import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { importar } from './backup'
import { arquivar, criar, duplicar, excluir, listar, obter, ordenar, restaurar, retirarExemploNaoUsado, salvar } from './baralhos'
import { db } from './db'
import { registrar } from './srs'

import type { Baralho } from './types'

const exemplo = (): Baralho => ({
  id: 'one-piece',
  titulo: 'One Piece',
  versao: 4,
  temas: [{ id: 'lore', nome: 'Lore' }],
  cartoes: [
    { id: 'op-l-01', tipo: 'vf', tema: 'lore', frente: 'Luffy comeu a Gomu Gomu no Mi.', resposta: true },
    { id: 'op-l-04', tipo: 'vf', tema: 'lore', frente: 'Zoro usa três espadas.', resposta: true },
  ],
})
/** Aparelho de uma versão antiga: o exemplo instalado pelo app. */
async function instalarExemplo(b = exemplo()) {
  await db.baralhos.put({ ...b, criadoEm: 1, atualizadoEm: 0 })
  await db.meta.put({ chave: 'semeado:one-piece', valor: '4' })
}

describe('baralhos no aparelho', () => {
  beforeEach(async () => {
    await db.delete()
    await db.open()
  })

  it('tira o exemplo nunca usado, uma vez só', async () => {
    await instalarExemplo()
    const meu = await criar('Meu baralho')
    expect(await retirarExemploNaoUsado(false)).toBe(true)
    expect((await listar()).map((b) => b.id)).toEqual([meu.id])
    // Recebido depois por link: não é apagado.
    await instalarExemplo()
    expect(await retirarExemploNaoUsado(false)).toBe(false)
    expect(await obter('one-piece')).toBeDefined()
  })

  it('sem o exemplo, não faz nada', async () => {
    const meu = await criar('Meu baralho')
    expect(await retirarExemploNaoUsado(false)).toBe(false)
    expect((await listar()).map((b) => b.id)).toEqual([meu.id])
  })

  const casos: [string, () => Promise<unknown>, boolean?][] = [
    ['já respondido', () => registrar('one-piece/op-l-01', 3, 'prova')],
    ['com uma revisão de outro aparelho', () => db.revisoes.add({ id: 'r', cartao: 'one-piece/op-l-04', nota: 1, data: 5, aparelho: 'x', modo: 'prova' })],
    ['com uma sessão', () => db.sessoes.put({ id: 's', baralho: 'one-piece', inicio: 1, fim: 2, ativoMs: 1, respostas: 0, acertos: 0, por: 'livre', bateuMeta: false, concluida: false, aparelho: 'x' })],
    ['com um cartão editado', () => instalarExemplo({ ...exemplo(), cartoes: exemplo().cartoes.map((c, i) => (i ? c : { ...c, editado: true })) })],
    ['com um cartão favorito', () => instalarExemplo({ ...exemplo(), cartoes: exemplo().cartoes.map((c, i) => (i ? c : { ...c, favoritoEm: 3 })) })],
    ['com um cartão novo da pessoa', () => instalarExemplo({ ...exemplo(), cartoes: [...exemplo().cartoes, { id: 'meu-1', tipo: 'vf', tema: 'lore', frente: 'x', resposta: true }] })],
    ['renomeado pela pessoa', () => instalarExemplo({ ...exemplo(), titulo: 'Meu One Piece' })],
    ['arquivado', () => instalarExemplo({ ...exemplo(), arquivadoEm: 9 })],
    ['com a sincronização ligada', async () => {}, true],
  ]
  for (const [nome, preparar, sync] of casos)
    it(`o exemplo fica: ${nome}`, async () => {
      await instalarExemplo()
      await preparar()
      expect(await retirarExemploNaoUsado(!!sync)).toBe(false)
      expect(await obter('one-piece')).toBeDefined()
    })

  it('cria, duplica (sem progresso), exclui e restaura', async () => {
    const b = await criar('Física 1')
    expect(b.id).toMatch(/^fisica-1-[a-z0-9]{1,4}$/)
    expect(b.temas).toEqual([{ id: 'geral', nome: 'Geral' }])
    await salvar({ ...b, cartoes: [{ id: 'c1', tipo: 'vf', tema: 'geral', frente: 'x', resposta: true }] })
    const d = await duplicar(b.id)
    expect(d.titulo).toBe('Cópia de Física 1')
    expect(d.id).not.toBe(b.id)
    expect(d.cartoes).toHaveLength(1)
    const removido = await excluir(b.id)
    expect((await listar()).map((x) => x.id)).toEqual([d.id])
    await restaurar(removido!)
    expect(await listar()).toHaveLength(2)
  })

  it('backup antigo (baralho com prova e sem objetivo) continua sendo restaurado', async () => {
    await importar(JSON.stringify({
      app: 'tatino', formato: 1, data: '2026-01-01T00:00:00.000Z', estados: [], revisoes: [], reportes: [], marcas: [],
      baralhos: [{ id: 'antigo', titulo: 'Antigo', versao: 1, prova: '2026-12-01', temas: [{ id: 'g', nome: 'Geral' }], cartoes: [] }],
    }))
    const b = await obter('antigo')
    expect(b).toMatchObject({ titulo: 'Antigo', prova: '2026-12-01' })
    expect(b?.objetivo).toBeUndefined()
  })

  it('ordem escolhida: alfabética até a pessoa organizar; novos no topo; desfazer volta ao lugar', async () => {
    const a = await criar('Alemão')
    const b = await criar('Biologia')
    const c = await criar('Cálculo')
    expect((await listar()).map((x) => x.titulo)).toEqual(['Alemão', 'Biologia', 'Cálculo'])

    await ordenar([c.id, 'nao-existe', a.id, b.id])
    expect((await listar()).map((x) => x.titulo)).toEqual(['Cálculo', 'Alemão', 'Biologia'])
    expect(JSON.parse((await db.meta.get('ordem-baralhos'))!.valor)).toEqual([c.id, a.id, b.id])

    await criar('Zoologia')
    expect((await listar()).map((x) => x.titulo)).toEqual(['Zoologia', 'Cálculo', 'Alemão', 'Biologia'])

    const removido = await excluir(a.id)
    await restaurar(removido!)
    expect((await listar()).map((x) => x.titulo)).toEqual(['Zoologia', 'Cálculo', 'Alemão', 'Biologia'])
  })

  it('ordenar sem citar um baralho (ex.: arquivado) o manda para o fim, não para o topo', async () => {
    const a = await criar('Alemão')
    const b = await criar('Biologia')
    const arq = await arquivar(await criar('Arquivado'))
    await ordenar([b.id, a.id])
    expect((await listar()).map((x) => x.id)).toEqual([b.id, a.id, arq.id])
  })
})
