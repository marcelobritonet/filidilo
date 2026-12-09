export const EXEMPLO_PERGUNTAS = 'Cole aqui, em qualquer formato:\nQual a unidade de força? N\nP: O que é inércia? R: resistência à mudança de movimento'

export const EXEMPLO_PERGUNTAS_EXATAS =
  'Cole aqui, cada uma com a resposta:\nQual a unidade de força? N\n\nQual é um gás nobre?\na) Oxigênio\nb) Hélio *\nc) Cloro\n\nA água ferve a 90 °C. (F)'

/** "Já tenho as perguntas": a IA pode criar variações ou o app mantém exatamente o que foi escrito (P168). */
export function EscolhaFidelidade({ exato, mudar }: { exato: boolean; mudar: (v: boolean) => void }) {
  return (
    <>
      <div class="segmentado" role="radiogroup" aria-label="Como usar o seu texto">
        <button role="radio" aria-checked={!exato} class={!exato ? 'ativo' : ''} onClick={() => mudar(false)}>
          Pode variar
        </button>
        <button role="radio" aria-checked={exato} class={exato ? 'ativo' : ''} onClick={() => mudar(true)}>
          Exatamente como escrevi
        </button>
      </div>
      <p class="dica">
        {exato
          ? 'Mesmo texto e mesmas alternativas; só a ordem delas pode mudar. Pergunta sem resposta no texto fica de fora.'
          : 'A IA pode criar outros jeitos de perguntar e alternativas, para você não decorar a tela.'}
      </p>
    </>
  )
}
