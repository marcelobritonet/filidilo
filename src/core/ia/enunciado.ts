// Enunciado que depende das alternativas (P161). Depois de 2 acertos seguidos, o cartão de alternativas
// aparece sem elas (`semAlternativas`, srs.ts): "Qual das alternativas…", "Assinale…", "Qual NÃO é…" e
// "Todas as anteriores" deixam de fazer sentido. Aqui o app reconhece esses casos pelo texto.
import type { Cartao, CartaoAssociacao } from '../types'

export const ERRO_ENUNCIADO =
  'o enunciado depende das alternativas ("qual das alternativas", "qual destes", "assinale", "exceto", "qual NÃO é"…): reescreva "frente" e cada "outrasFrentes" como pergunta que se responde sem ver as opções'
export const ERRO_CERTA_DEPENDE =
  'a resposta certa cita as outras opções ("Todas as anteriores", "A e B"…): troque por uma resposta que valha sozinha'

const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()

// O que se escolhe numa lista: "alternativa" e "opção" sozinhas não bastam ("energia alternativa", "opção de compra").
const ITEM = '(?:alternativas?|opc(?:ao|oes)|itens|item|afirmac(?:ao|oes)|afirmativas?|assertivas?|proposic(?:ao|oes))'
const LISTA = '(?:abaixo|a seguir|acima|seguintes?|listad[ao]s?|apresentad[ao]s?|citad[ao]s?|corret[ao]s?|cert[ao]s?|incorret[ao]s?|errad[ao]s?|fals[ao]s?|verdadeir[ao]s?)'

/** Sobre o texto sem acento e em minúsculas. */
const PADROES: RegExp[] = [
  // "qual das alternativas", "que opção", "entre as opções", "nas alternativas"
  new RegExp(`\\b(?:qual|quais|que|d[ao]s|n[ao]s|entre (?:as|os)|dentre (?:as|os))\\s+${ITEM}\\b`),
  // "a alternativa correta", "as opções abaixo", "a afirmação falsa"
  new RegExp(`\\b${ITEM}\\s+(?:que\\s+)?${LISTA}\\b`),
  // "qual destes", "quais dessas", "qual dos seguintes", "qual dentre"
  /\b(?:qual|quais|que)\s+(?:d(?:est|ess)[ae]s?\b|d[ao]s\s+seguintes\b|dentre\b|entre\s+(?:est|ess)[ae]s\b)/,
  /\b(?:dentre|entre)\s+(?:as|os)\s+seguintes\b/,
  // comandos de prova
  /\b(?:assinale|marque|selecione)\b/,
  /\bescolha\s+(?:a|o|uma|um)\s+(?:alternativa|opcao|item|resposta|correta|certa)\b/,
  /\b(?:correto|incorreto|certo|errado|possivel)\s+afirmar\b/,
  /\bpode-se\s+afirmar\b/,
  // "qual é a incorreta?", "quais são as verdadeiras?"
  /\b(?:qual|quais)\s+(?:e|sao)?\s*(?:a|o|as|os)\s+(?:incorret|errad|corret|cert|fals|verdadeir)[ao]s?\b/,
  // exclusão: "… são mamíferos, exceto:"
  /\bexceto\s*[:.?…]*$/,
  // negativa: "qual NÃO é…", "quais não pertencem…"
  /\b(?:qual|quais|que)\b[^?.!]*\bnao\s+(?:e|sao|pertence|pertencem|faz parte|fazem parte|esta|estao|corresponde|correspondem|representa|representam)\b/,
  // lista anunciada no fim: "… a seguir:", "… abaixo?"
  /\b(?:a seguir|abaixo)\s*[:?.]*$/,
]

/** Ênfase de prova, no texto original: "NÃO", "EXCETO", "INCORRETA". */
const ENFASE = /(?:^|[^A-Za-zÀ-ú])(?:NÃO|NAO|EXCETO|INCORRETA|INCORRETO|ERRADA|ERRADO|FALSA|FALSO)(?![A-Za-zÀ-ú])/

/** O enunciado só faz sentido com a lista de alternativas à vista? */
export function enunciadoDepende(texto: unknown): boolean {
  if (typeof texto !== 'string') return false
  if (ENFASE.test(texto)) return true
  const t = normal(texto)
  return PADROES.some((p) => p.test(t))
}

/** A resposta cita as outras opções: "Todas as anteriores", "Nenhuma das alternativas", "A e B", "I e III". */
const CERTA: RegExp[] = [
  /\b(?:todas|todos|nenhuma|nenhum|ambas|ambos)\b.*\b(?:anteriores|acima|alternativas|opcoes|itens|afirmac(?:ao|oes)|afirmativas)\b/,
  /^(?:todas|todos|nenhuma|nenhum|ambas|ambos)\.?$/,
  /^(?:apenas |somente |so )?(?:as |os )?(?:alternativas |opcoes |itens )?\(?[a-h]\)?(?:\s*,\s*\(?[a-h]\)?)*\s+e\s+\(?[a-h]\)?\.?$/,
  /^(?:apenas |somente |so )?(?:as |os )?(?:afirmac(?:ao|oes) |afirmativas |itens )?[ivx]+(?:\s*,\s*[ivx]+)*\s+e\s+[ivx]+\.?$/,
  /\bas duas (?:primeiras|ultimas)\b/,
]

export function certaDepende(texto: unknown): boolean {
  if (typeof texto !== 'string') return false
  const t = normal(texto)
  return CERTA.some((p) => p.test(t))
}

const formasDaCerta = (c: CartaoAssociacao): unknown[] => [Array.isArray(c.opcoes) ? c.opcoes[c.correta] : undefined, ...(Array.isArray(c.outrasFormas) ? c.outrasFormas : [])]
const enunciados = (c: CartaoAssociacao): unknown[] => [c.frente, ...(Array.isArray(c.outrasFrentes) ? c.outrasFrentes : [])]

/**
 * Os enunciados (a frente e os de `outrasFrentes`) que valem sem as alternativas.
 * Vazio: o cartão nunca aparece sem elas (marcado com `soComOpcoes`, resposta que cita as outras opções,
 * ou nenhum enunciado que se entenda sozinho).
 */
export function frentesSozinhas(c: CartaoAssociacao): string[] {
  if (c.soComOpcoes || c.comoEscrito || formasDaCerta(c).some(certaDepende)) return []
  return enunciados(c).filter((f): f is string => typeof f === 'string' && !!f.trim() && !enunciadoDepende(f))
}

/** Pode aparecer sem as alternativas? Os outros tipos não mudam com esta regra. */
export const valeSemAlternativas = (c: Cartao): boolean => c.tipo !== 'associacao' || frentesSozinhas(c).length > 0

/** Problemas para o pedido de correção: enunciado ou resposta que dependem da lista. Cartão marcado com `soComOpcoes` passa. */
export function problemasDeEnunciado(c: Cartao): string[] {
  if (c.tipo !== 'associacao' || c.soComOpcoes || c.comoEscrito) return []
  const p: string[] = []
  if (enunciados(c).some(enunciadoDepende)) p.push(ERRO_ENUNCIADO)
  if (formasDaCerta(c).some(certaDepende)) p.push(ERRO_CERTA_DEPENDE)
  return p
}

/**
 * Questão de prova (ou pergunta da própria pessoa) fica com as palavras dela: se nenhum enunciado vale sozinho,
 * o cartão é marcado para nunca perder as alternativas.
 */
export function marcarSoComOpcoes<T extends Cartao>(c: T): T {
  if (c.tipo !== 'associacao' || c.soComOpcoes || frentesSozinhas(c).length) return c
  return { ...c, soComOpcoes: true }
}
