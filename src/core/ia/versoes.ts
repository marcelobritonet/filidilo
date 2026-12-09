// Versão de cada instrução da IA (P161). A instrução leva um código ("criar-20") que a IA devolve no JSON;
// o app confere se a resposta veio da instrução atual e grava o código em cada cartão.
// Mude o número ao alterar as regras da instrução, para comparar a qualidade entre versões.

export const VERSAO_INSTRUCAO = 21
export const VERSAO_PLANO = 18
export const VERSAO_RENOVACAO = 1
export const VERSAO_CORRECAO = 1
export const VERSAO_EXATO = 1

export type TipoInstrucao = 'criar' | 'formatar' | 'plano' | 'renovar' | 'corrigir' | 'exato'

const VERSOES: Record<TipoInstrucao, number> = {
  criar: VERSAO_INSTRUCAO,
  formatar: VERSAO_INSTRUCAO,
  plano: VERSAO_PLANO,
  renovar: VERSAO_RENOVACAO,
  corrigir: VERSAO_CORRECAO,
  exato: VERSAO_EXATO,
}

/** O código que vai na instrução e volta na resposta, ex.: "criar-20". */
export const codigoInstrucao = (tipo: TipoInstrucao): string => `${tipo}-${VERSOES[tipo]}`

/** Linha da instrução que pede o código de volta. */
export const regraCodigo = (tipo: TipoInstrucao): string =>
  `- "instrucao": copie exatamente "${codigoInstrucao(tipo)}". É o código desta instrução; o app confere com ele se a resposta está no formato atual.`

/** "atual": o código é o da instrução de hoje. "antiga": outro número. "ausente": a resposta veio sem código (ou com um que o app não conhece). */
export type SituacaoInstrucao = 'atual' | 'antiga' | 'ausente'

export interface InstrucaoLida {
  /** O código que veio na resposta, quando é um código do app. É o que fica gravado no cartão. */
  codigo?: string
  situacao: SituacaoInstrucao
}

const CODIGO = /^(criar|formatar|plano|renovar|corrigir|exato)-(\d{1,4})$/

/** Confere o campo "instrucao" da resposta (no topo do JSON ou, no Corrigir, dentro do cartão). */
export function conferirInstrucao(dados: unknown): InstrucaoLida {
  const bruto = dados && typeof dados === 'object' && !Array.isArray(dados) ? (dados as Record<string, unknown>).instrucao : undefined
  const m = typeof bruto === 'string' ? CODIGO.exec(bruto.trim().toLowerCase()) : null
  if (!m) return { situacao: 'ausente' }
  const codigo = `${m[1]}-${Number(m[2])}`
  return { codigo, situacao: Number(m[2]) === VERSOES[m[1] as TipoInstrucao] ? 'atual' : 'antiga' }
}

/** Aviso para a pessoa quando a resposta não veio da instrução atual. Os cartões entram do mesmo jeito. */
export function avisoInstrucao(i: InstrucaoLida | undefined): string | undefined {
  if (!i || i.situacao === 'atual') return undefined
  return i.situacao === 'antiga'
    ? 'Esta resposta foi feita com uma instrução antiga. Os cartões entram, mas a instrução de agora cria perguntas melhores: na próxima vez, copie a instrução de novo.'
    : 'A resposta veio sem o código da instrução: ela pode ter sido feita com uma instrução antiga. Os cartões entram do mesmo jeito; na próxima vez, copie a instrução de novo.'
}

/** Propriedades da telemetria: o código que veio e se confere com a instrução atual. */
export const telemetriaInstrucao = (i: InstrucaoLida): { versao_resposta: string; versao_confere: boolean } => ({
  versao_resposta: i.codigo ?? 'ausente',
  versao_confere: i.situacao === 'atual',
})
