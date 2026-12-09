# Instruções para agentes (Claude, Copilot, Codex e outros)

Leia antes de mexer no projeto. Vale para qualquer sessão, de qualquer IA.

## Por onde começar

| Passo | O quê |
|---|---|
| 1 | `PENDENCIAS.md` é a fonte da verdade. A ordem é do mais recente para o mais antigo: item novo entra no topo, com o próximo número `P…`. Altere ali o que for acrescentado, concluído ou removido. |
| 2 | Pode haver outra sessão trabalhando nesta mesma pasta. Antes de commitar, rode `git status` e `git diff` e adicione só os seus arquivos. Na `PENDENCIAS.md`, mude só as suas linhas: nunca reescreva o arquivo a partir de uma cópia antiga. |
| 3 | Textos para a pessoa em pt-BR. Pendências, opções e decisões em tabelas, uma linha por item. |
| 4 | O app se chama **Filidilo** (antes **tatino.**). Em texto corrido, Filidilo com F maiúsculo; o logotipo é **filidilo**, em minúsculas e sem ponto (manual em `docs/marca-filidilo/design-system/`). Os identificadores internos continuam `tatino`: banco `tatino`, chaves `tatino-*` do `localStorage`, `app: "tatino"` nos arquivos, backups e links. Trocar algum deles apaga dados ou quebra o que já foi enviado: só com migração e com o ok do Marcelo. O worker de links é o `filidilo-links` (desde a v3.14.2), com o KV `tatino-links-links` (o worker antigo `tatino-links` foi apagado em 25/11/2026; o KV fica). O link que vai para a conversa é o da página pública, o worker `filidilo` (`worker/wrangler.pagina.toml`, mesmo KV): `filidilo.britin.workers.dev/<código>` (não troque o subdomínio `britin`: outros projetos do Marcelo usam a mesma conta) mostra a prévia com o nome do baralho e leva ao app (`?b=`); a raiz `filidilo.britin.workers.dev/` é o endereço público do app (convites, imagens e README usam ela, que leva ao app com os mesmos parâmetros). O endereço `marcelobritonet.github.io/filidilo/` é onde o app roda: não o escreva em textos para quem usa. O app guarda um link por baralho (`src/core/linksGuardados.ts`): não crie link novo a cada envio. Variáveis do build: `VITE_LINKS_URL` (API) e `VITE_LINK_PUBLICO` (página pública). O repo `marcelobritonet/tatino` (pasta `../tatino-redirecionamento`) só redireciona o endereço antigo `/tatino/` para `/filidilo/`: não apague. |

## Testar sem sujar as estatísticas

O app manda eventos anônimos ao PostHog (`src/core/telemetria.ts`). Teste não pode virar dado de uso.

| Onde o teste roda | Manda eventos? | O que fazer |
|---|---|---|
| Computador: `npm run dev` ou `npm run preview` (localhost) | **Não.** Sem `VITE_POSTHOG_KEY` a telemetria fica desligada | Nada. É o lugar preferido para testar. Nunca crie um `.env` com `VITE_POSTHOG_KEY`. |
| Site publicado (https://marcelobritonet.github.io/filidilo/) num celular ou navegador | **Sim** | Antes, marque o aparelho como de teste: abra uma vez `https://marcelobritonet.github.io/filidilo/?teste=1`. O rodapé passa a mostrar "aparelho de teste" e todo evento vai com `teste: true`. `?teste=0` desmarca. No Android, o app instalado divide os dados com o Chrome; no iPhone, o app da tela inicial é separado do Safari (marque nos dois). |
| Navegador do agente (painel do Claude, Playwright etc.) no site publicado | **Sim** | Prefira o localhost. Se precisar do site publicado, abra primeiro com `?teste=1`. |
| Celular de verdade na rede local: `filidilo-celular` + `links-celular` do `.claude/launch.json` (`vite.celular.config.ts`) | **Não**, como no localhost | Celular no mesmo Wi-Fi; abra `http://<IP do Mac>:5180/filidilo/` (o IP sai de `ipconfig getifaddr en0` e pode mudar). Os links usam o worker local por `/dev-links`. Sem HTTPS: copiar para a área de transferência e instalar podem não funcionar |
| Testes automáticos (`npm test`) | Não | Nada. |
| Conversas com a IA (Gemini, ChatGPT…) para testar instruções | Não | Nada: elas não passam pelo app. Para levar a resposta ao app, use o localhost. |

**Nas consultas do PostHog** (projeto 740606, SQL em us.posthog.com), tire os testes:

```sql
-- eventos reais: sem a marca de teste e sem aparelhos que já foram marcados como teste
select … from events
where coalesce(toString(properties.teste), '') != 'true'
  and distinct_id not in (select distinct_id from events where event = 'aparelho_teste')
```

Todo evento traz `versao` (a versão do app na hora do evento). Eventos de antes da v3.10.4 trazem a versão da hora do envio, e os aparelhos de teste dessa época não estão marcados.

## Testar as instruções da IA

Toda mudança em `src/core/ia/` que altere uma instrução (`montarInstrucao`, `montarInstrucaoFormatacao`, `montarPlano`, `montarRenovacao`, `montarPedidoCorrecao`, `montarInstrucaoExata`, `montarCorrecaoExata`) sobe a versão dela em `src/core/ia/versoes.ts` (o código que a IA devolve em `"instrucao"` e que fica gravado no cartão) e é testada **nas duas IAs** antes de ficar pronta:

| IA | Onde | Como |
|---|---|---|
| Gemini | gemini.google.com, anônimo (sem login) | Uma conversa nova por pedido |
| ChatGPT | chatgpt.com, sem login | Uma conversa nova por pedido; se aparecer a opção, use o chat temporário |

**Se a IA pedir login ou verificação (CAPTCHA):** pare nessa IA, registre "não testado no ChatGPT: pediu login/verificação" (ou "no Gemini") na tabela do teste e na `PENDENCIAS.md`, e avise o Marcelo. O agente nunca resolve CAPTCHA nem entra com senha; o Marcelo roda esse teste ou libera o acesso. Teste na outra IA normalmente.

| Passo | O quê |
|---|---|
| 1. Gerar a instrução | Idêntica à do app: gere com `montarInstrucao` / `montarInstrucaoFormatacao` / `montarPlano` / `montarPedidoCorrecao` (`src/core/ia/`), não reescreva à mão |
| 2. Colar no navegador do agente | A área de transferência do sistema não chega ao painel do navegador. Funciona assim: um teste do vitest (descartável, fora do repositório ou não commitado) chama a função e grava o texto num arquivo do scratchpad; depois, no campo de mensagem da IA, insira o texto com `javascript_tool`: foque o campo e rode `document.execCommand('insertText', false, texto)`. Digitar com o teclado simulado é lento e quebra as linhas |
| 3. Conferir o formato | Regras de `src/core/validar.ts` (ou `lerPlano` / leitura do app com a resposta colada) |
| 4. Revisar o conteúdo | Cartão a cartão: o validador não pega erro de conteúdo |
| 5. Registrar | Um arquivo em `docs/v3/testes/` (modelo: `T-P90-multipla-escolha.md`), com uma tabela por IA ou uma coluna por IA, e o resultado das duas IAs na linha da `PENDENCIAS.md`. Avaliações maiores, como a do plano, ficam em `docs/v3/AVALIACAO-*.md` |

## Publicar uma versão

**Novidade só é publicada depois de o Marcelo testar.** Entregue pronta e testada em localhost, deixe a pendência como "Aguardando o Marcelo testar" e publique só com o ok dele. Correção de bug pequena, ou quando ele pedir para publicar, segue direto:

| Passo | Comando ou arquivo |
|---|---|
| 1. Verificar | `npm test`, `npm run typecheck`, `npm run build`; mudança visível: testar no navegador em localhost |
| 2. Versão | `npm version X.Y.Z --no-git-tag-version` (SemVer: novidade sobe o do meio, correção o último). Confira antes a última versão em `git log origin/main`, porque outra sessão pode ter publicado |
| 3. Changelog | Seção nova no topo do `CHANGELOG.md`, em pt-BR, escrita para quem usa o app |
| 4. Pendências | Marcar o item como "✅ Publicada na vX.Y.Z (data)" na `PENDENCIAS.md` |
| 5. Commit e push | `git add` só dos seus arquivos; mensagem `vX.Y.Z · resumo`; `git push origin main` (o push publica no GitHub Pages) |
| 6. Release | `gh release create vX.Y.Z --target main --title "vX.Y.Z · resumo" --notes "…"` |
| 7. Conferir | `gh run watch` no workflow "Publicar no GitHub Pages" e a versão nova no rodapé do site no ar |
