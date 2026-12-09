import katex from 'katex'
import 'katex/dist/katex.min.css'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// "R$ 10" e "US$ 10" são dinheiro, não o começo de uma fórmula. "$R$" (a variável R) continua fórmula.
const DINHEIRO = /(^|[^$\\A-Za-z])(R|US)\$(?=\s?\d)/g
const MARCA = '\u0001'

function html(texto: string): string {
  return texto
    .replace(DINHEIRO, `$1$2${MARCA}`)
    .split(/(\$[^$]+\$)/g)
    .map((parte) => {
      if (parte.startsWith('$') && parte.endsWith('$') && parte.length > 2) {
        try {
          return katex.renderToString(parte.slice(1, -1).replaceAll(MARCA, '\\$'), { throwOnError: false, output: 'html' })
        } catch {
          return esc(parte)
        }
      }
      return esc(parte)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>')
    })
    .join('')
    .replaceAll(MARCA, '$')
}

/** Texto com fórmulas entre $...$ e **negrito**. */
export function Tex({ texto, class: cls }: { texto: string; class?: string }) {
  return <span class={cls} dangerouslySetInnerHTML={{ __html: html(texto) }} />
}
