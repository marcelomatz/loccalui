// Descritores das páginas de /docs/frameworks. O código exibido vem de arquivos reais em packages/examples/ (testados e compilados).
import type { Target } from "./support.ts"

export type FrameworkDoc = {
  id: Exclude<Target, "css">
  title: string
  summary: string
  install: string
  /** Arquivos de packages/examples/ exibidos como "como configurar". */
  setup: { title: string; file: string; lang: string }[]
  /** Pasta de packages/examples/snippets usada nos exemplos por componente. */
  snippetFile: string | null
  snippetLang: string
  notes: string[]
}

export const frameworks: FrameworkDoc[] = [
  {
    id: "vanilla",
    title: "HTML e JavaScript",
    summary: "Custom elements em Light DOM: sem Shadow DOM, sem framework e sem Tailwind em runtime. Estilize com CSS puro e tokens.",
    install: "npm install @loccal/ui @loccal/core",
    setup: [
      { title: "index.html (bundler)", file: "packages/examples/html/index.html", lang: "html" },
      { title: "main.ts", file: "packages/examples/html/main.ts", lang: "ts" },
      { title: "cdn.html (sem build)", file: "packages/examples/html/cdn.html", lang: "html" },
    ],
    snippetFile: "html.html",
    snippetLang: "html",
    notes: [
      "Importar o modulo registra o elemento: `import \"@loccal/ui/wc/dialog\"`, ou `import \"@loccal/ui/wc\"` para todos.",
      "Textos vem de `labels` (propriedade ou atributo JSON) e `locale` (pt-BR, en-US, es-ES).",
      "Quando os filhos são criados depois do elemento (frameworks que montam o no pai primeiro), button, dialog e tabs aguardam um microtask para ler as partes.",
    ],
  },
  {
    id: "react",
    title: "React",
    summary: "Dois caminhos: os componentes de `@loccal/ui` (Tailwind 4, os módulos do contrato do pacote) e os adaptadores `@loccal/react` (sem Tailwind, os 6 componentes da camada vanilla).",
    install: "npm install @loccal/ui @base-ui/react react react-dom tailwindcss",
    setup: [{ title: "main.tsx (@loccal/react)", file: "packages/examples/react/main.tsx", lang: "tsx" }],
    snippetFile: null,
    snippetLang: "tsx",
    notes: [
      "Os exemplos de cada componente (aba React na página do componente) usam `@loccal/ui`.",
      "`@loccal/ui` exige Tailwind 4 e `tw-animate-css` no app; `@loccal/react` só precisa de `@loccal/ui/wc/styles.css`.",
    ],
  },
  {
    id: "next",
    title: "Next.js",
    summary: "App Router. Componentes de `@loccal/ui` com estado e foco gerenciado são Client Components; os adaptadores `@loccal/react` renderizam em Server Components com o HTML correto.",
    install: "npm install @loccal/ui @loccal/react @loccal/core",
    setup: [
      { title: "app/layout.tsx", file: "packages/examples/next/app/layout.tsx", lang: "tsx" },
      { title: "app/page.tsx (Server Component)", file: "packages/examples/next/app/page.tsx", lang: "tsx" },
    ],
    snippetFile: null,
    snippetLang: "tsx",
    notes: [
      "O site do Loccal UI é um app Next 16 e consome os mesmos componentes que o pacote publica.",
      "Componentes marcados como `client` na matriz precisam de `\"use client\"` no arquivo que os importa quando usados com estado.",
    ],
  },
  {
    id: "vue",
    title: "Vue",
    summary: "Adaptadores Vue 3.5+ que renderizam o mesmo markup dos custom elements e ligam o controlador do `@loccal/core` em `onMounted`.",
    install: "npm install @loccal/vue @loccal/core @loccal/ui",
    setup: [
      { title: "main.ts", file: "packages/examples/vue/main.ts", lang: "ts" },
      { title: "App.vue", file: "packages/examples/vue/App.vue", lang: "vue" },
    ],
    snippetFile: "vue.vue",
    snippetLang: "vue",
    notes: ["`v-model` em Select (valor) e Dialog (`v-model:open`).", "Importe `@loccal/ui/wc/styles.css` uma vez."],
  },
  {
    id: "svelte",
    title: "Svelte",
    summary: "Componentes Svelte 5 (runes) com o mesmo markup. Callbacks como props (`onselect`, `onclose`).",
    install: "npm install @loccal/svelte @loccal/core @loccal/ui",
    setup: [
      { title: "main.ts", file: "packages/examples/svelte/main.ts", lang: "ts" },
      { title: "App.svelte", file: "packages/examples/svelte/App.svelte", lang: "svelte" },
    ],
    snippetFile: "svelte.svelte",
    snippetLang: "svelte",
    notes: ["`bind:value` em Select.", "O pacote publica os arquivos `.svelte` (o bundler do app os compila)."],
  },
  {
    id: "angular",
    title: "Angular",
    summary: "Componentes standalone finos sobre os custom elements. Entradas e saídas tipadas, sem CUSTOM_ELEMENTS_SCHEMA. Compilado em modo parcial (AOT) e verificado com `strictTemplates`.",
    install: "npm install @loccal/angular @loccal/ui @loccal/core",
    setup: [
      { title: "main.ts", file: "packages/examples/angular/src/main.ts", lang: "ts" },
      { title: "app.component.ts", file: "packages/examples/angular/src/app.component.ts", lang: "ts" },
    ],
    snippetFile: "angular.ts",
    snippetLang: "ts",
    notes: [
      "Em `angular.json`, adicione `node_modules/@loccal/ui/dist-wc/styles.css` em `styles`.",
      "Select recebe opções pela entrada `options` (não use `<option>` filhos). Dialog, Tabs e Button leem as partes `data-part` projetadas.",
      "Funciona com change detection sem zone.js (`provideZonelessChangeDetection`) e com zone.js.",
    ],
  },
]

export const getFramework = (id: string) => frameworks.find((f) => f.id === id)
