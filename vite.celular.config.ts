// Testar no celular pela rede local (launch.json: "links-celular" + "filidilo-celular").
// O celular só fala com o Vite (http://<IP do Mac>:5180/filidilo/); o Vite repassa /dev-links ao worker
// local (127.0.0.1:8790). Assim não importa o IP do Mac, nem é preciso liberar a origem no worker.
// Sem VITE_POSTHOG_KEY: não manda estatísticas.
import { defineConfig, mergeConfig } from 'vitest/config'
import base from './vite.config'

export default mergeConfig(
  base,
  defineConfig({
    server: {
      host: '0.0.0.0',
      port: 5180,
      strictPort: true,
      proxy: {
        '/dev-links': { target: 'http://127.0.0.1:8790', rewrite: (p) => p.replace(/^\/dev-links/, '') },
      },
    },
  }),
)
