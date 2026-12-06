# Arquitetura do Loccal UI

O Loccal UI separa o comportamento dos componentes (maquinas de estado, teclado, ARIA, foco) da camada que desenha na tela. Assim o mesmo componente existe como React, como custom element e como adaptador para Vue, Svelte e Angular, com o mesmo markup e o mesmo CSS.

## Pacotes

| Pacote | Papel |
| --- | --- |
| `@loccal/core` | Nucleo headless em TypeScript, sem dependencias e sem acesso a DOM no import (seguro para SSR). Maquinas de estado, teclado, a11y, i18n, icones e tokens CSS. |
| `@loccal/ui` | Componentes React (Tailwind 4) por subpath, o CSS base (`styles.css`) e a camada vanilla em `@loccal/ui/wc` (custom elements em Light DOM) com bundle para CDN. |
| `@loccal/react` | Adaptadores React 19 / Next, compativeis com RSC. |
| `@loccal/vue` | Adaptadores Vue 3. |
| `@loccal/svelte` | Componentes Svelte 5 (runes). |
| `@loccal/angular` | Componentes Angular standalone sobre os custom elements. |

## Contrato da maquina

Cada componente headless expoe tres pecas:

1. `createX(options)` devolve uma maquina com `state`, `send(event)`, `subscribe(fn)` e `destroy()`. As transicoes sao puras e testaveis sem DOM.
2. `getXProps(snapshot, parte, labels)` devolve os atributos (`role`, `aria-*`, `data-state`, `tabindex`, `id`) de cada parte. E uma funcao pura, usada tambem no servidor.
3. `bindX(elements, machine)` liga eventos de teclado, ponteiro e foco no cliente e devolve a funcao de limpeza.

Os adaptadores usam 1 e 2 para renderizar e 3 depois de montar. O custom element usa as tres em `connectedCallback`.

## Estilo e tokens

- Os tokens sao variaveis CSS (`--background`, `--primary`, `--radius` e a densidade desktop). Tema claro e escuro por atributo `data-theme` ou `prefers-color-scheme`.
- A camada vanilla usa CSS puro com `@layer`, seletores por `data-slot` e `data-variant`, sem Tailwind em runtime. Apps com Tailwind continuam podendo sobrescrever com utilitarios.
- Icones sao dados (`loccalIcon(nome, tamanho)`), renderizados como SVG com traco unico de 1,5px.

## Internacionalizacao

Todo texto visivel vem de `labels`, com padrao em pt-BR. Os idiomas pt-BR, en-US e es-ES sao suportados. O custom element aceita `labels` como propriedade ou como atributo JSON; os adaptadores recebem a prop `labels`. A troca global de idioma usa `setLoccalLocale` e o evento `loccal:locale-changed`.

## SSR, hidratacao e CDN

- No servidor, os adaptadores usam `getXProps` com o estado inicial para emitir ARIA correto, sem tocar no DOM.
- Na hidratacao, o controlador so liga eventos no cliente. Os atributos do servidor e do cliente vem da mesma funcao, sem divergencia.
- HTML puro: carregue `loccal-ui.min.js` como modulo e `loccal-ui.css`, e use `<loccal-dialog>` e os demais elementos. Com bundler: `import "@loccal/ui/wc/dialog"`.

## Testes

- Core: `node --test`, sobre maquinas e funcoes de props puras.
- Custom elements e adaptadores: Vitest com happy-dom, cobrindo foco preso, ESC, setas, ARIA e rotulos nos tres idiomas.
- Exemplos: um app minimo por alvo (HTML, React, Next, Vue, Svelte, Angular), compilado nos testes.
- Contrato: `contract/api.json` registra a API publica; o teste falha se ela mudar sem um changeset adequado.

## Adicionando um componente a camada vanilla

1. Maquina e funcoes de props em `packages/core`.
2. Custom element em `packages/ui/wc`.
3. Adaptadores em `packages/react`, `packages/vue`, `packages/svelte` e `packages/angular`.
4. Os cinco exemplos em `packages/examples/snippets/<slug>/` e a matriz de suporte (`npm run matrix`).
