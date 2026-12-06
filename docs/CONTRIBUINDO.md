# Contribuindo

Obrigado por querer ajudar o Loccal UI. Este guia explica como rodar o projeto, onde cada coisa fica, como testar e como enviar uma mudanca. Ao contribuir, voce concorda que o seu codigo sera distribuido sob a licenca [MIT](https://opensource.org/license/mit) do projeto.

## Codigo de conduta

Participar do projeto significa seguir o `CODE_OF_CONDUCT.md` (na raiz do repositorio). Vulnerabilidades devem ser relatadas como descrito em `SECURITY.md` (na raiz do repositorio), nunca em issues publicas.

## Preparar o ambiente

Requisitos: Node.js 22 ou superior e npm. O repositorio usa **npm** (um unico `package-lock.json`) e tem tres instalacoes independentes, cada uma com seu `node_modules`:

| Pasta | Para que serve | Comando |
| --- | --- | --- |
| raiz | site (Next 16), componentes React e testes de lib | `npm install` |
| `packages/` | toolchain dos pacotes vanilla: vitest, happy-dom, vue, svelte, vite e esbuild | `npm install --no-package-lock` |
| `packages/angular/` | Angular e TypeScript proprios (isolados dos demais) | `npm install --no-package-lock --legacy-peer-deps` |

Para ver o site localmente: `npm run dev` e abra `http://localhost:3000`.

## Estrutura

Veja [ESTRUTURA.md](ESTRUTURA.md). Em resumo: `components/ui` e a fonte dos componentes React, `packages/` tem o nucleo, os custom elements e os adaptadores, `app/` e o site de documentacao.

## Testes e verificacoes

```bash
npm run typecheck                    # tsc --noEmit
npm test                             # testes de lib: componentes, icones, a11y, tokens, modelos, docs e links
npm run test:packages                # core, adaptadores, exemplos, Angular e exemplos Vite
npm run test --prefix packages/ui    # contrato da API publica do @loccal/ui
npm run matrix:check                 # matriz de suporte em dia
npm run build                        # next build
```

Toda mudanca deve passar nesses comandos. Se voce alterar algo gerado (icones, matriz, auditoria, tokens), rode o gerador correspondente (`npm run icons:gen`, `npm run matrix`, `npm run audit:components`, `npm run tokens:build`) e inclua o resultado.

## Adicionar um componente

1. Crie `components/ui/<slug>.tsx`. Textos visiveis entram por props `labels`; use tokens semanticos, sem cor literal, e nenhum emoji (icones apenas pelos nomes de `components/ui/icons`).
2. Registre em `lib/registry.ts` (categoria e descricao) e crie `components/demos/<slug>.tsx` com a entrada em `components/demos/index.tsx`.
3. Rode `npm run audit:components` e `npm run matrix`.
4. Rode `cd packages/ui && node scripts/contract.mjs update && node scripts/build.mjs`. Remover ou alterar API exige um changeset major (`npx changeset`). Para aposentar algo, marque `@deprecated` e remova so na proxima major.
5. Para a camada vanilla, siga [ARQUITETURA-VANILLA.md](../packages/ui/docs/ARQUITETURA-VANILLA.md).

## Documentacao

- Paginas do site sao rotas em `app/docs/`. A navegacao, a busca e o teste de links partem de `lib/docs-structure.ts`: ao criar uma pagina, inclua-a la.
- Documentos em Markdown ficam em `docs/` ou `packages/ui/docs/` e sao servidos em `/docs/<slug>`; registre o arquivo em `markdownDocs`.
- Todo codigo exibido no site vem de arquivo real e testado em `packages/examples/`.

## Commits

Mensagens curtas, no imperativo, em uma linha de resumo (por exemplo `button: adiciona variante soft`). Mudancas em `packages/ui` pedem um changeset (`npx changeset`) com uma linha por componente afetado.

## Abrir uma issue

Antes de abrir, procure issues parecidas. Inclua a versao do pacote, o framework e a versao, os passos para reproduzir, o resultado esperado e o obtido. Use os modelos em `.github/ISSUE_TEMPLATE`.

## Abrir um pull request

1. Faca um fork e crie uma branch a partir de `main`.
2. Mantenha a mudanca pequena e focada; descreva o que muda e por que.
3. Rode as verificacoes acima e marque o checklist do modelo de PR.
4. Evolucao e aditiva: nao quebre a API publica dentro da mesma major.

## Licenca

O Loccal UI e distribuido sob a licenca MIT. Veja `LICENSE` (na raiz do repositorio).
