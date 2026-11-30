import './lembrete.css'
import { useState } from 'preact/hooks'
import { deveOferecerLembrete, HORA_PADRAO, HORAS_LEMBRETE, lerLembrete, lerOfertaLembrete, linkGoogleAgenda, montarIcs, type LembreteGuardado } from '../core/lembrete'
import { urlPublicaDoApp } from '../core/link'
import { evento } from '../core/telemetria'

const CHAVE = 'tatino-lembrete'

export function lembreteGuardado(): LembreteGuardado | null {
  try {
    return lerLembrete(localStorage.getItem(CHAVE))
  } catch {
    return null
  }
}

const CHAVE_OFERTA = 'tatino-lembrete-oferta'

/**
 * Mostrar o convite no fim desta sessão? (P156: a partir do 2º dia de estudo, 1 vez a cada 7 dias, 3 no total.)
 * Quando sim, já conta esta vez. Chame uma vez por fim de sessão.
 */
export function oferecerLembreteAgora(diasEstudados: number, agora = Date.now()): boolean {
  try {
    const oferta = lerOfertaLembrete(localStorage.getItem(CHAVE_OFERTA))
    if (!deveOferecerLembrete(diasEstudados, oferta, !!lembreteGuardado(), agora)) return false
    localStorage.setItem(CHAVE_OFERTA, JSON.stringify({ vezes: (oferta?.vezes ?? 0) + 1, ultima: agora }))
    return true
  } catch {
    return false
  }
}

/** Esquece o lembrete neste aparelho (o evento continua na agenda: quem tira é a pessoa, na agenda). */
function esquecer() {
  try {
    localStorage.removeItem(CHAVE)
  } catch {
    /* nada a fazer */
  }
}

function guardar(l: LembreteGuardado) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(l))
  } catch {
    /* sem espaço: o lembrete já foi para a agenda */
  }
}

/** Android e computador: Google Agenda. iPhone: o arquivo .ics abre direto na agenda do aparelho. */
const ehIphone = () => !/Android/.test(navigator.userAgent) && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

/** Entrega o .ics: no celular, pela folha de compartilhar (a pessoa escolhe a agenda); senão, baixa o arquivo. */
async function entregarIcs(texto: string): Promise<void> {
  const arquivo = new File([texto], 'lembrete-filidilo.ics', { type: 'text/calendar' })
  if (navigator.canShare?.({ files: [arquivo] }) && !ehIphone()) {
    try {
      await navigator.share({ files: [arquivo], title: 'Lembrete do Filidilo' })
      return
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw e
    }
  }
  const url = URL.createObjectURL(arquivo)
  const a = document.createElement('a')
  a.href = url
  a.download = arquivo.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}

/**
 * Janela "Lembrar todo dia": escolhe o horário e manda o evento diário para a agenda.
 * O lembrete vive na agenda da pessoa (funciona em qualquer aparelho, sem servidor e sem permissão de notificação).
 */
export function LembreteModal({ onde, fechar, pronto }: { onde: 'fim_sessao' | 'inicio' | 'preferencias'; fechar: () => void; pronto: (l: LembreteGuardado) => void }) {
  const [hora, setHora] = useState<number>(HORA_PADRAO)
  const iphone = ehIphone()
  const url = urlPublicaDoApp('lembrete')

  const concluir = (agenda: LembreteGuardado['agenda']) => {
    const l = { hora, agenda, em: new Date().toISOString().slice(0, 10) }
    guardar(l)
    evento('lembrete_criado', { onde, agenda, hora })
    pronto(l)
  }
  const google = () => {
    window.open(linkGoogleAgenda(hora, url), '_blank', 'noopener')
    concluir('google')
  }
  const arquivo = () => {
    entregarIcs(montarIcs(hora, url))
      .then(() => concluir('arquivo'))
      .catch(() => undefined)
  }

  return (
    <div class="modal-fundo" onClick={(e) => e.target === e.currentTarget && fechar()}>
      <div class="modal lembrete" role="dialog" aria-modal="true" aria-labelledby="titulo-lembrete">
        <h2 id="titulo-lembrete">Lembrar todo dia</h2>
        <p>Um aviso na sua agenda, todo dia na mesma hora, para uma sessão curta. Você pode apagar quando quiser, na própria agenda.</p>
        <p class="rotulo" id="hora-lembrete">Horário</p>
        <div class="chips" role="radiogroup" aria-labelledby="hora-lembrete">
          {HORAS_LEMBRETE.map((h) => (
            <button class={`chip ${hora === h ? 'ativo' : ''}`} role="radio" aria-checked={hora === h} onClick={() => setHora(h)}>
              {h}h
            </button>
          ))}
        </div>
        {iphone ? (
          <>
            <button class="btn principal" onClick={arquivo}>
              Adicionar à agenda do iPhone
            </button>
            <button class="link" onClick={google}>
              Usar o Google Agenda
            </button>
          </>
        ) : (
          <>
            <button class="btn principal" onClick={google}>
              Adicionar ao Google Agenda
            </button>
            <button class="link" onClick={arquivo}>
              Outra agenda (arquivo .ics)
            </button>
          </>
        )}
        <button class="btn secundario" onClick={fechar}>
          Agora não
        </button>
      </div>
    </div>
  )
}

/** Botão discreto que abre a janela; depois de criado, vira a confirmação com o horário. */
export function OfertaLembrete({ onde }: { onde: 'fim_sessao' | 'inicio' | 'preferencias' }) {
  const [lembrete, setLembrete] = useState(lembreteGuardado)
  const [aberto, setAberto] = useState(false)
  if (lembrete)
    return (
      <p class="dica lembrete-ok" role="status">
        ✓ Lembrete na agenda todo dia às {lembrete.hora}h.
      </p>
    )
  return (
    <>
      <button
        class="btn secundario"
        onClick={() => {
          evento('lembrete_aberto', { onde })
          setAberto(true)
        }}
      >
        Me lembrar todo dia
      </button>
      {aberto && (
        <LembreteModal
          onde={onde}
          fechar={() => setAberto(false)}
          pronto={(l) => {
            setAberto(false)
            setLembrete(l)
          }}
        />
      )}
    </>
  )
}

/** Preferências → Lembrete diário (P156): criar, trocar o horário ou deixar de lembrar. */
export function LembretePreferencias() {
  const [lembrete, setLembrete] = useState(lembreteGuardado)
  const [aberto, setAberto] = useState(false)
  const [tirado, setTirado] = useState(false)
  return (
    <section class="bloco lembrete-pref">
      <strong>Lembrete diário</strong>
      {lembrete ? (
        <>
          <p class="dica">Todo dia às {lembrete.hora}h, na sua agenda.</p>
          <div class="lembrete-pref-acoes">
            <button class="btn secundario" onClick={() => { evento('lembrete_aberto', { onde: 'preferencias' }); setAberto(true) }}>
              Trocar o horário
            </button>
            <button class="btn terciario" onClick={() => { esquecer(); setLembrete(null); setTirado(true); evento('lembrete_tirado') }}>
              Não lembrar mais
            </button>
          </div>
        </>
      ) : (
        <>
          <p class="dica">{tirado ? 'Pronto. Para parar os avisos, apague o evento "Estudar no Filidilo" da sua agenda.' : 'Um aviso por dia na sua agenda, no horário que você escolher.'}</p>
          <button class="btn secundario" onClick={() => { evento('lembrete_aberto', { onde: 'preferencias' }); setAberto(true) }}>
            Me lembrar todo dia
          </button>
        </>
      )}
      {aberto && (
        <LembreteModal
          onde="preferencias"
          fechar={() => setAberto(false)}
          pronto={(l) => {
            setAberto(false)
            setTirado(false)
            setLembrete(l)
          }}
        />
      )}
    </section>
  )
}
