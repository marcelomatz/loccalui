// Exports aditivos da camada vanilla (custom elements). Mesclados em package.json pelo build.mjs.
// WC_COMPONENTS: slugs com custom element. WC_FILE: arquivo (em wc/src) que registra o slug, quando nao e <slug>.ts.
const STATIC = ["scrollable", "split-button", "container", "site-footer", "hero", "feature-grid", "pricing", "cta", "testimonials", "faq", "status-page", "docs-layout", "app-shell", "desktop-shell", "site-header", "sidebar", "settings-page", "auth-page", "log-panel", "hash-chain", "settings-layout", "model-list", "command-block", "ai-panel", "pane-tree", "stepper", "breadcrumb", "pagination", "timeline", "scroll-area", "badge", "card", "label", "separator", "kbd", "spinner", "skeleton", "progress", "alert", "avatar", "empty", "stat", "table", "field", "input-group", "button-group", "connection-status", "metric-grid", "window-frame", "input", "textarea", "slider"]
const TOGGLE = ["switch", "checkbox", "toggle"]
const DISCLOSURE = ["accordion", "collapsible"]
const CHOICE = ["radio-group", "toggle-group"]
const DIALOGS = ["sheet", "drawer", "alert-dialog"]
const TREE = ["tree-view"]
const TOAST = ["sonner"]
const SOLO = ["number-field", "input-otp", "resizable", "data-table", "calendar", "navigation-menu", "file-tree"]
const PALETTE = ["command", "history-palette"]
const FIELDS2 = ["locale-switch", "shell-picker", "menubar", "dropzone"]
const FLOATING = ["popover", "tooltip", "hover-card", "dropdown-menu", "context-menu"]
export const WC_COMPONENTS = ["button", "dialog", "select", "tabs", "terminal-tabs", "status-bar", ...STATIC, ...TOGGLE, ...DISCLOSURE, ...DIALOGS, ...CHOICE, ...FLOATING, ...TREE, ...TOAST, ...SOLO, ...FIELDS2, ...PALETTE]
/** Slugs cujo CSS funciona sem JavaScript (markup estatico). Interativos (switch, checkbox, toggle) ficam parciais. */
export const WC_CSS_STATIC = STATIC
export const WC_FILE = Object.fromEntries([...STATIC.map((s) => [s, "static"]), ...TOGGLE.map((s) => [s, "toggle"]), ...DISCLOSURE.map((s) => [s, "disclosure"]), ...DIALOGS.map((s) => [s, "dialog"]), ...CHOICE.map((s) => [s, "choice"]), ...FLOATING.map((s) => [s, "floating"]), ...TREE.map((s) => [s, "tree"]), ...TOAST.map((s) => [s, "toaster"]), ...SOLO.map((s) => [s, s]), ...FIELDS2.map((s) => [s, "fields2"]), ...PALETTE.map((s) => [s, "command"])])

/** Niveis parciais declarados com motivo (slug -> motivo). Um slug aqui nao conta como suportado na matriz. */
export const WC_PARTIAL = {
  "site-header": "Versao estatica: marca, links e acoes. Sem o menu em gaveta no mobile nem fechar ao navegar, que existem so no React.",
  "sidebar": "Versao estatica: grupos, itens (state=active) e modo trilho por atributo. Sem alternar o trilho nem navegar por teclado entre itens, que existem so no React.",
  "settings-page": "Versao estatica: secoes e barra de salvar. Sem estado de formulario sujo, validacao nem navegacao sincronizada, que existem so no React.",
  "auth-page": "Versao estatica: cartao, titulo, formulario e rodape. Sem alternar entre entrar, criar conta e recuperar acesso, que existe so no React.",
  "log-panel": "Versao estatica: marcacao, niveis e CSS. Faltam filtro por nivel e texto, destaque da busca, seguir o fim e limpar, que existem so no componente React.",
  "hash-chain": "Versao estatica: lista de hashes com estado (state) e CSS. Sem verificacao nem copia, que existem so no React.",
  "settings-layout": "Versao estatica: navegacao, secoes e CSS. Sem selecao de secao ativa por rota nem rolagem sincronizada, que existem so no React.",
  "model-list": "Versao estatica: itens com estado e CSS. Sem busca, selecao por teclado nem acoes, que existem so no React.",
  "command-block": "Versao estatica: cabecalho, comando, saida e estado. Sem recolher, copiar nem acoes, que existem so no React.",
  "ai-panel": "Versao estatica: cabecalho, mensagens (state=user|assistant), entrada e CSS. Sem envio, streaming nem markdown, que existem so no React.",
  "pane-tree": "Versao estatica: divisoes e paineis aninhados com CSS. Sem arrastar divisores nem foco entre paineis, que existem so no React.",
  calendar: "Um mes por vez, modos single/multiple/range, teclado (setas, Home/End, PageUp/PageDown), limites min/max, datas desabilitadas e idioma via Intl. Faltam menus de mes/ano no cabecalho, numeros de semana e varios meses lado a lado, que existem no React (react-day-picker).",
  "terminal-view": "Sem versao vanilla: depende do emulador de terminal @xterm/xterm (biblioteca de terceiros, fora da regra de nao usar biblioteca de UI). Escrever um emulador VT proprio e um projeto a parte; por ora so React.",
  chart: "Sem versao vanilla: depende de recharts (React). Um motor de graficos em SVG sem biblioteca e um projeto a parte (ARQUITETURA-VANILLA, secao 10); por ora so React.",
}

export function wcExports() {
  const map = {
    "./wc": { types: "./dist-wc/index.d.ts", import: "./dist-wc/index.js", default: "./dist-wc/index.js" },
    "./wc/base": { types: "./dist-wc/base.d.ts", import: "./dist-wc/base.js", default: "./dist-wc/base.js" },
  }
  for (const c of WC_COMPONENTS) {
    const f = WC_FILE[c] ?? c
    map[`./wc/${c}`] = { types: `./dist-wc/${f}.d.ts`, import: `./dist-wc/${f}.js`, default: `./dist-wc/${f}.js` }
  }
  for (const f of ["static", "toggle", "disclosure", "choice"]) map[`./wc/${f}`] = { types: `./dist-wc/${f}.d.ts`, import: `./dist-wc/${f}.js`, default: `./dist-wc/${f}.js` }
  map["./wc/styles.css"] = "./dist-wc/styles.css"
  map["./cdn"] = "./dist-cdn/loccal-ui.min.js"
  map["./cdn/loccal-ui.css"] = "./dist-cdn/loccal-ui.css"
  return map
}
