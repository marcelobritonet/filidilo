/**
 * Atalhos de teclado do estudo (computador): espaço ou Enter mostram a resposta e seguem,
 * 1 a 9 escolhem a alternativa ou a nota, N é "Não sei".
 * Os atalhos apertam os mesmos botões da tela, para valer em todo tipo de cartão sem repetir a lógica.
 */
export type Atalho = { tipo: 'principal' } | { tipo: 'numero'; n: number } | { tipo: 'naoSei' }

export function lerTecla(e: { key: string; ctrlKey?: boolean; metaKey?: boolean; altKey?: boolean }): Atalho | null {
  if (e.ctrlKey || e.metaKey || e.altKey) return null
  if (e.key === ' ' || e.key === 'Enter') return { tipo: 'principal' }
  if (/^[1-9]$/.test(e.key)) return { tipo: 'numero', n: Number(e.key) }
  if (e.key === 'n' || e.key === 'N') return { tipo: 'naoSei' }
  return null
}

const visivel = (b: HTMLButtonElement | null | undefined) => (b && !b.disabled ? b : null)

/** O botão que o atalho aperta agora, ou nada. */
export function botaoDoAtalho(a: Atalho, raiz: ParentNode = document): HTMLButtonElement | null {
  const folha = raiz.querySelector<HTMLElement>('.folha:not(.recolhida) .folha-acoes')
  if (a.tipo === 'principal') {
    if (folha) return visivel(folha.querySelector('button'))
    return visivel(raiz.querySelector<HTMLButtonElement>('.cartao .virar')) ?? visivel(raiz.querySelector<HTMLButtonElement>('.cartao button.principal:not([disabled])'))
  }
  if (a.tipo === 'numero') {
    const lista = folha ? folha.querySelectorAll<HTMLButtonElement>('.notas button') : raiz.querySelectorAll<HTMLButtonElement>('.cartao .opcoes .opcao:not(.item-coluna):not([disabled])')
    return visivel(lista[a.n - 1])
  }
  return folha ? null : visivel(raiz.querySelector<HTMLButtonElement>('.cartao .nao-sei'))
}

/** Tecla vinda de um campo de texto, de outra janela aberta ou de um botão focado (que já reage sozinho a espaço e Enter). */
export function ignorarTecla(e: KeyboardEvent, a: Atalho): boolean {
  const alvo = e.target as HTMLElement | null
  if (alvo?.closest('input, textarea, select, [contenteditable="true"]')) return true
  if (document.querySelector('.modal-fundo')) return true
  return a.tipo === 'principal' && alvo?.tagName === 'BUTTON'
}

/** No computador (mouse e teclado), não no celular. */
export const ehComputador = () => typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches
