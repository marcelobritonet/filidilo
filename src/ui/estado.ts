import { useEffect, useState } from 'preact/hooks'
import { listar, retirarExemploNaoUsado } from '../core/baralhos'
import { db, type Estado } from '../core/db'
import { lerEstado } from '../core/sync'
import { evento } from '../core/telemetria'
import type { Baralho } from '../core/types'

/** O app começa sem baralho; o exemplo das versões antigas sai se nunca foi usado. */
let pronto: Promise<void> | null = null
export const prepararBanco = () =>
  (pronto ??= lerEstado()
    .then((sync) => retirarExemploNaoUsado(!!sync))
    .then((retirou) => void (retirou && evento('exemplo_retirado')))
    .catch(() => {}))

export const nomeTema = (b: Baralho, id: string) => b.temas.find((t) => t.id === id)?.nome ?? id

/** Lista de baralhos, recarregada quando `versao` muda. */
export function useBaralhos(versao: number) {
  const [baralhos, setBaralhos] = useState<Baralho[] | null>(null)
  useEffect(() => {
    prepararBanco()
      .then(listar)
      .then(setBaralhos)
  }, [versao])
  return baralhos
}

/** Mapa id → estado, recarregado quando `versao` muda. */
export function useEstados(versao: number) {
  const [estados, setEstados] = useState<Map<string, Estado> | null>(null)
  useEffect(() => {
    db.estados.toArray().then((l) => setEstados(new Map(l.map((e) => [e.id, e]))))
  }, [versao])
  return estados
}
