// Gera os exemplos por framework (examples/snippets/<slug>/{html.html,css.html,vue.vue,svelte.svelte,angular.ts}) a partir de
// uma unica marcacao com custom elements. Uso: node tools/gen-snippets.mjs (a partir de packages/).
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const here = path.dirname(fileURLToPath(import.meta.url))
const out = path.join(here, "../examples/snippets")
const { STATIC_SPECS, getStaticProps, getPartProps, componentName } = await import(pathToFileURL(path.join(here, "../core/src/index.ts")).href)

const pascal = (s) => s.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("")
const HEAD = `<link rel="stylesheet" href="https://cdn.example.com/loccal-ui.css" />\n<script type="module" src="https://cdn.example.com/loccal-ui.min.js"></script>\n\n`

/** slug -> marcacao (custom elements) e, para os de formulario, marcacao CSS escrita a mao. */
export const SNIPPETS = {
  breadcrumb: `<loccal-breadcrumb>
  <loccal-breadcrumb-list>
    <loccal-breadcrumb-item><loccal-breadcrumb-link href="/">Início</loccal-breadcrumb-link></loccal-breadcrumb-item>
    <loccal-breadcrumb-separator></loccal-breadcrumb-separator>
    <loccal-breadcrumb-item><loccal-breadcrumb-page>Configurações</loccal-breadcrumb-page></loccal-breadcrumb-item>
  </loccal-breadcrumb-list>
</loccal-breadcrumb>`,
  pagination: `<loccal-pagination>
  <loccal-pagination-content>
    <loccal-pagination-item><loccal-pagination-previous href="?p=1">Anterior</loccal-pagination-previous></loccal-pagination-item>
    <loccal-pagination-item><loccal-pagination-link href="?p=2" aria-current="page">2</loccal-pagination-link></loccal-pagination-item>
    <loccal-pagination-item><loccal-pagination-next href="?p=3">Próxima</loccal-pagination-next></loccal-pagination-item>
  </loccal-pagination-content>
</loccal-pagination>`,
  timeline: `<loccal-timeline>
  <loccal-timeline-item>
    <loccal-timeline-marker></loccal-timeline-marker>
    <loccal-timeline-content><loccal-timeline-title>Build concluído</loccal-timeline-title><loccal-timeline-description>Sem erros.</loccal-timeline-description></loccal-timeline-content>
  </loccal-timeline-item>
</loccal-timeline>`,
  "scroll-area": `<loccal-scroll-area style="height: 6rem">
  <p>Linha 1</p><p>Linha 2</p><p>Linha 3</p><p>Linha 4</p><p>Linha 5</p>
</loccal-scroll-area>`,
  accordion: `<loccal-accordion type="single" collapsible value="a">
  <loccal-accordion-item value="a">
    <loccal-accordion-trigger>Instalação</loccal-accordion-trigger>
    <loccal-accordion-content>Rode npm install.</loccal-accordion-content>
  </loccal-accordion-item>
  <loccal-accordion-item value="b">
    <loccal-accordion-trigger>Uso</loccal-accordion-trigger>
    <loccal-accordion-content>Importe o componente.</loccal-accordion-content>
  </loccal-accordion-item>
</loccal-accordion>`,
  collapsible: `<loccal-collapsible>
  <loccal-collapsible-trigger>Mais detalhes</loccal-collapsible-trigger>
  <loccal-collapsible-content>Texto escondido até abrir.</loccal-collapsible-content>
</loccal-collapsible>`,
  "radio-group": `<loccal-radio-group value="bash">
  <loccal-radio-group-item value="bash">Bash</loccal-radio-group-item>
  <loccal-radio-group-item value="pwsh">PowerShell</loccal-radio-group-item>
  <loccal-radio-group-item value="cmd" disabled>Prompt</loccal-radio-group-item>
</loccal-radio-group>`,
  "toggle-group": `<loccal-toggle-group type="single" value="list">
  <loccal-toggle-group-item value="list">Lista</loccal-toggle-group-item>
  <loccal-toggle-group-item value="grid">Grade</loccal-toggle-group-item>
</loccal-toggle-group>`,
  stepper: `<loccal-stepper>
  <loccal-stepper-item state="complete"><loccal-stepper-indicator>1</loccal-stepper-indicator><loccal-stepper-title>Conta</loccal-stepper-title></loccal-stepper-item>
  <loccal-stepper-item state="current"><loccal-stepper-indicator>2</loccal-stepper-indicator><loccal-stepper-title>Plano</loccal-stepper-title></loccal-stepper-item>
  <loccal-stepper-item><loccal-stepper-indicator>3</loccal-stepper-indicator><loccal-stepper-title>Revisão</loccal-stepper-title></loccal-stepper-item>
</loccal-stepper>`,
  "log-panel": `<loccal-log-panel>\n  <loccal-log-panel-lines>\n    <loccal-log-panel-line state="info"><loccal-log-panel-time>12:00:01</loccal-log-panel-time><loccal-log-panel-level>INF</loccal-log-panel-level><loccal-log-panel-message>servidor iniciado</loccal-log-panel-message></loccal-log-panel-line>\n    <loccal-log-panel-line state="error"><loccal-log-panel-time>12:00:02</loccal-log-panel-time><loccal-log-panel-level>ERR</loccal-log-panel-level><loccal-log-panel-message>falha ao conectar</loccal-log-panel-message></loccal-log-panel-line>\n  </loccal-log-panel-lines>\n</loccal-log-panel>`,
  "hash-chain": `<loccal-hash-chain>\n  <loccal-hash-chain-item state="valid"><loccal-hash-chain-label>Bloco 1</loccal-hash-chain-label><loccal-hash-chain-hash>a3f9c2</loccal-hash-chain-hash></loccal-hash-chain-item>\n  <loccal-hash-chain-item state="pending"><loccal-hash-chain-label>Bloco 2</loccal-hash-chain-label><loccal-hash-chain-hash>7be410</loccal-hash-chain-hash></loccal-hash-chain-item>\n</loccal-hash-chain>`,
  "settings-layout": `<loccal-settings-layout>\n  <loccal-settings-layout-nav>Geral</loccal-settings-layout-nav>\n  <loccal-settings-layout-content>\n    <loccal-settings-layout-section><loccal-settings-layout-title>Aparência</loccal-settings-layout-title><loccal-settings-layout-description>Tema e densidade.</loccal-settings-layout-description></loccal-settings-layout-section>\n  </loccal-settings-layout-content>\n</loccal-settings-layout>`,
  "model-list": `<loccal-model-list>\n  <loccal-model-list-item state="selected"><loccal-model-list-name>llama3</loccal-model-list-name><loccal-model-list-meta>4,7 GB</loccal-model-list-meta></loccal-model-list-item>\n  <loccal-model-list-item state="available"><loccal-model-list-name>mistral</loccal-model-list-name><loccal-model-list-meta>4,1 GB</loccal-model-list-meta></loccal-model-list-item>\n</loccal-model-list>`,
  "command-block": `<loccal-command-block>\n  <loccal-command-block-header><loccal-command-block-prompt>$</loccal-command-block-prompt><loccal-command-block-command>npm test</loccal-command-block-command><loccal-command-block-status state="success">0</loccal-command-block-status></loccal-command-block-header>\n  <loccal-command-block-output>66 testes passaram</loccal-command-block-output>\n</loccal-command-block>`,
  "ai-panel": `<loccal-ai-panel>\n  <loccal-ai-panel-header>Assistente</loccal-ai-panel-header>\n  <loccal-ai-panel-messages>\n    <loccal-ai-panel-message state="user">Liste os arquivos</loccal-ai-panel-message>\n    <loccal-ai-panel-message state="assistant">Encontrei 3 arquivos.</loccal-ai-panel-message>\n  </loccal-ai-panel-messages>\n</loccal-ai-panel>`,
  "pane-tree": `<loccal-pane-tree style="height: 8rem">\n  <loccal-pane-tree-split state="horizontal">\n    <loccal-pane-tree-pane>Terminal 1</loccal-pane-tree-pane>\n    <loccal-pane-tree-pane>Terminal 2</loccal-pane-tree-pane>\n  </loccal-pane-tree-split>\n</loccal-pane-tree>`,
  "container": "<loccal-container>\n  <loccal-container-header><loccal-container-title>Projetos</loccal-container-title><loccal-container-description>Estrutura base da página.</loccal-container-description></loccal-container-header>\n  <loccal-container-section>Conteudo</loccal-container-section>\n</loccal-container>",
  "site-footer": "<loccal-site-footer>\n  <loccal-site-footer-brand>Loccal UI</loccal-site-footer-brand>\n  <loccal-site-footer-columns>\n    <loccal-site-footer-column><loccal-site-footer-title>Produto</loccal-site-footer-title><loccal-site-footer-link href=\"#\">Recursos</loccal-site-footer-link></loccal-site-footer-column>\n  </loccal-site-footer-columns>\n  <loccal-site-footer-legal>2026 Loccal</loccal-site-footer-legal>\n</loccal-site-footer>",
  "hero": "<loccal-hero>\n  <loccal-hero-badge>Novo</loccal-hero-badge>\n  <loccal-hero-title>Interfaces densas e acessiveis</loccal-hero-title>\n  <loccal-hero-description>Componentes para web e desktop.</loccal-hero-description>\n  <loccal-hero-actions><loccal-button>Comecar</loccal-button></loccal-hero-actions>\n</loccal-hero>",
  "feature-grid": "<loccal-feature-grid>\n  <loccal-feature-grid-item><loccal-feature-grid-icon>*</loccal-feature-grid-icon><loccal-feature-grid-title>Rapido</loccal-feature-grid-title><loccal-feature-grid-description>Sem runtime pesado.</loccal-feature-grid-description></loccal-feature-grid-item>\n  <loccal-feature-grid-item><loccal-feature-grid-title>Acessivel</loccal-feature-grid-title><loccal-feature-grid-description>ARIA e teclado.</loccal-feature-grid-description></loccal-feature-grid-item>\n</loccal-feature-grid>",
  "pricing": "<loccal-pricing>\n  <loccal-pricing-plan><loccal-pricing-name>Basico</loccal-pricing-name><loccal-pricing-price>R$ 0</loccal-pricing-price><loccal-pricing-features><loccal-pricing-feature>1 projeto</loccal-pricing-feature></loccal-pricing-features></loccal-pricing-plan>\n  <loccal-pricing-plan state=\"featured\"><loccal-pricing-name>Pro</loccal-pricing-name><loccal-pricing-price>R$ 49</loccal-pricing-price><loccal-pricing-features><loccal-pricing-feature>Projetos ilimitados</loccal-pricing-feature></loccal-pricing-features></loccal-pricing-plan>\n</loccal-pricing>",
  "cta": "<loccal-cta>\n  <loccal-cta-title>Pronto para começar?</loccal-cta-title>\n  <loccal-cta-description>Crie sua conta em minutos.</loccal-cta-description>\n  <loccal-cta-actions><loccal-button>Criar conta</loccal-button></loccal-cta-actions>\n</loccal-cta>",
  "testimonials": "<loccal-testimonials>\n  <loccal-testimonials-item><loccal-testimonials-quote>Reduziu nosso tempo de entrega.</loccal-testimonials-quote><loccal-testimonials-author>Ana, Acme</loccal-testimonials-author></loccal-testimonials-item>\n  <loccal-testimonials-logos><loccal-testimonials-logo>Acme</loccal-testimonials-logo><loccal-testimonials-logo>Globex</loccal-testimonials-logo></loccal-testimonials-logos>\n</loccal-testimonials>",
  "faq": "<loccal-faq>\n  <loccal-faq-item><loccal-faq-question>Funciona sem JavaScript?</loccal-faq-question><loccal-faq-answer>Sim: usa details e summary nativos.</loccal-faq-answer></loccal-faq-item>\n  <loccal-faq-item><loccal-faq-question>Posso trocar o tema?</loccal-faq-question><loccal-faq-answer>Sim, por variaveis CSS.</loccal-faq-answer></loccal-faq-item>\n</loccal-faq>",
  "status-page": "<loccal-status-page>\n  <loccal-status-page-icon>404</loccal-status-page-icon>\n  <loccal-status-page-title>Página não encontrada</loccal-status-page-title>\n  <loccal-status-page-description>O endereço não existe.</loccal-status-page-description>\n</loccal-status-page>",
  "docs-layout": "<loccal-docs-layout>\n  <loccal-docs-layout-nav><loccal-docs-layout-link href=\"#a\">Introducao</loccal-docs-layout-link></loccal-docs-layout-nav>\n  <loccal-docs-layout-article>Artigo</loccal-docs-layout-article>\n  <loccal-docs-layout-toc><loccal-docs-layout-title>Nesta pagina</loccal-docs-layout-title><loccal-docs-layout-link href=\"#a\">Introducao</loccal-docs-layout-link></loccal-docs-layout-toc>\n</loccal-docs-layout>",
  "app-shell": "<loccal-app-shell style=\"height: 10rem\">\n  <loccal-app-shell-sidebar>Menu</loccal-app-shell-sidebar>\n  <loccal-app-shell-topbar>Painel</loccal-app-shell-topbar>\n  <loccal-app-shell-content>Conteudo</loccal-app-shell-content>\n</loccal-app-shell>",
  "desktop-shell": "<loccal-desktop-shell style=\"height: 10rem\">\n  <loccal-desktop-shell-titlebar>Meu app</loccal-desktop-shell-titlebar>\n  <loccal-desktop-shell-ribbon>Arquivo  Editar</loccal-desktop-shell-ribbon>\n  <loccal-desktop-shell-body>Corpo</loccal-desktop-shell-body>\n  <loccal-desktop-shell-statusbar>pronto</loccal-desktop-shell-statusbar>\n</loccal-desktop-shell>",
  "site-header": "<loccal-site-header>\n  <loccal-site-header-brand>Loccal UI</loccal-site-header-brand>\n  <loccal-site-header-nav><loccal-site-header-link href=\"#\">Docs</loccal-site-header-link></loccal-site-header-nav>\n  <loccal-site-header-actions>Entrar</loccal-site-header-actions>\n</loccal-site-header>",
  "sidebar": "<loccal-sidebar>\n  <loccal-sidebar-group><loccal-sidebar-label>Geral</loccal-sidebar-label><loccal-sidebar-item href=\"#\" state=\"active\">Painel</loccal-sidebar-item><loccal-sidebar-item href=\"#\">Projetos</loccal-sidebar-item></loccal-sidebar-group>\n</loccal-sidebar>",
  "settings-page": "<loccal-settings-page>\n  <loccal-settings-page-section><loccal-settings-page-title>Perfil</loccal-settings-page-title><loccal-settings-page-description>Dados publicos.</loccal-settings-page-description></loccal-settings-page-section>\n  <loccal-settings-page-footer>Salvar</loccal-settings-page-footer>\n</loccal-settings-page>",
  "auth-page": "<loccal-auth-page>\n  <loccal-auth-page-card><loccal-auth-page-title>Entrar</loccal-auth-page-title><loccal-auth-page-description>Use seu e-mail.</loccal-auth-page-description></loccal-auth-page-card>\n</loccal-auth-page>",
  scrollable: `<loccal-scrollable aria-label="Registro" variant="thin" style="max-height: 6rem">\n  <p>Linha 1</p><p>Linha 2</p><p>Linha 3</p><p>Linha 4</p><p>Linha 5</p>\n</loccal-scrollable>`,
  "split-button": `<loccal-split-button>
  <loccal-button>Executar</loccal-button>
  <loccal-button aria-label="Mais opcoes" data-part="trigger">v</loccal-button>
</loccal-split-button>`,
  badge: `<loccal-badge>Novo</loccal-badge>\n<loccal-badge variant="outline">Beta</loccal-badge>\n<loccal-badge variant="success">Ativo</loccal-badge>`,
  card: `<loccal-card>\n  <loccal-card-header>\n    <loccal-card-title>Plano</loccal-card-title>\n    <loccal-card-description>Cobrança mensal</loccal-card-description>\n  </loccal-card-header>\n  <loccal-card-content>R$ 29,00</loccal-card-content>\n  <loccal-card-footer>Renova em 1 de junho</loccal-card-footer>\n</loccal-card>`,
  label: `<loccal-label for="email">E-mail</loccal-label>`,
  separator: `<p>Acima</p>\n<loccal-separator></loccal-separator>\n<p>Abaixo</p>`,
  kbd: `<loccal-kbd>Ctrl</loccal-kbd> + <loccal-kbd>K</loccal-kbd>`,
  spinner: `<loccal-spinner></loccal-spinner>`,
  skeleton: `<loccal-skeleton style="height: 1rem; width: 12rem"></loccal-skeleton>`,
  progress: `<loccal-progress value="60"></loccal-progress>`,
  alert: `<loccal-alert variant="destructive">\n  <loccal-alert-title>Falha ao salvar</loccal-alert-title>\n  <loccal-alert-description>Tente novamente em instantes.</loccal-alert-description>\n</loccal-alert>`,
  avatar: `<loccal-avatar>\n  <loccal-avatar-image src="/avatar.png" alt="Ana"></loccal-avatar-image>\n  <loccal-avatar-fallback>AN</loccal-avatar-fallback>\n</loccal-avatar>`,
  empty: `<loccal-empty>\n  <loccal-empty-header>\n    <loccal-empty-title>Nada por aqui</loccal-empty-title>\n    <loccal-empty-description>Crie o primeiro item.</loccal-empty-description>\n  </loccal-empty-header>\n</loccal-empty>`,
  stat: `<loccal-stat>\n  <loccal-stat-label>Sessões</loccal-stat-label>\n  <loccal-stat-value>1.284</loccal-stat-value>\n  <loccal-stat-hint>nas últimas 24 h</loccal-stat-hint>\n</loccal-stat>`,
  table: `<loccal-table>\n  <loccal-table-header>\n    <loccal-table-row><loccal-table-head>Nome</loccal-table-head><loccal-table-head>Estado</loccal-table-head></loccal-table-row>\n  </loccal-table-header>\n  <loccal-table-body>\n    <loccal-table-row><loccal-table-cell>bash</loccal-table-cell><loccal-table-cell>ativo</loccal-table-cell></loccal-table-row>\n  </loccal-table-body>\n</loccal-table>`,
  field: `<loccal-field>\n  <loccal-field-label>Nome</loccal-field-label>\n  <loccal-input name="nome"></loccal-input>\n  <loccal-field-description>Como aparece no perfil.</loccal-field-description>\n</loccal-field>`,
  "input-group": `<loccal-input-group>\n  <loccal-input-group-addon>https://</loccal-input-group-addon>\n  <loccal-input placeholder="dominio.com"></loccal-input>\n</loccal-input-group>`,
  "button-group": `<loccal-button-group>\n  <loccal-button variant="outline">Anterior</loccal-button>\n  <loccal-button variant="outline">Próximo</loccal-button>\n</loccal-button-group>`,
  "connection-status": `<loccal-connection-status variant="connected">Conectado</loccal-connection-status>`,
  "metric-grid": `<loccal-metric-grid>\n  <loccal-metric-grid-item>CPU 12%</loccal-metric-grid-item>\n  <loccal-metric-grid-item>Memória 3,1 GB</loccal-metric-grid-item>\n</loccal-metric-grid>`,
  "window-frame": `<loccal-window-frame>\n  <loccal-window-frame-titlebar><loccal-window-frame-title>Terminal</loccal-window-frame-title></loccal-window-frame-titlebar>\n  <loccal-window-frame-body>conteúdo</loccal-window-frame-body>\n</loccal-window-frame>`,
  input: `<loccal-input name="nome" placeholder="Seu nome"></loccal-input>`,
  slider: `<loccal-slider min="0" max="100" value="40" name="volume"></loccal-slider>`,
  textarea: `<loccal-textarea name="nota" placeholder="Escreva uma nota" rows="3"></loccal-textarea>`,
  switch: `<loccal-switch name="notificacoes"></loccal-switch>`,
  checkbox: `<loccal-checkbox name="aceito"></loccal-checkbox>\n<loccal-checkbox checked="indeterminate"></loccal-checkbox>`,
  toggle: `<loccal-toggle variant="outline">Negrito</loccal-toggle>`,
}
/** Marcacao so-CSS dos que nao sao derivaveis dos atributos do core (formularios). */
const CSS_ONLY = {
  accordion: `<div data-slot="accordion" data-type="single">
  <div data-slot="accordion-item" data-state="open">
    <button data-slot="accordion-trigger" type="button" aria-expanded="true">Instalação</button>
    <div data-slot="accordion-content" role="region">Rode npm install.</div>
  </div>
  <div data-slot="accordion-item" data-state="closed">
    <button data-slot="accordion-trigger" type="button" aria-expanded="false">Uso</button>
    <div data-slot="accordion-content" role="region" hidden>Importe o componente.</div>
  </div>
</div>`,
  collapsible: `<div data-slot="collapsible" data-state="closed">
  <button data-slot="collapsible-trigger" type="button" aria-expanded="false">Mais detalhes</button>
  <div data-slot="collapsible-content" hidden>Texto escondido até abrir.</div>
</div>`,
  input: `<input data-slot="input" name="nome" placeholder="Seu nome" />`,
  "radio-group": `<div data-slot="radio-group" role="radiogroup" data-orientation="horizontal"><button data-slot="radio-group-item" type="button" role="radio" aria-checked="true" data-state="checked"></button><button data-slot="radio-group-item" type="button" role="radio" aria-checked="false" data-state="unchecked"></button></div>`,
  "toggle-group": `<div data-slot="toggle-group" role="group" data-orientation="horizontal" data-type="single"><button data-slot="toggle-group-item" type="button" aria-pressed="true" data-state="on">Lista</button><button data-slot="toggle-group-item" type="button" aria-pressed="false" data-state="off">Grade</button></div>`,
  slider: `<input data-slot="slider" type="range" min="0" max="100" value="40" name="volume" />`,
  textarea: `<textarea data-slot="textarea" name="nota" placeholder="Escreva uma nota" rows="3"></textarea>`,
  switch: `<button data-slot="switch" type="button" role="switch" aria-checked="true" data-state="checked" data-size="default"><span data-slot="switch-thumb" data-state="checked"></span></button>`,
  checkbox: `<button data-slot="checkbox" type="button" role="checkbox" aria-checked="true" data-state="checked"><span data-slot="checkbox-indicator" data-state="checked"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12.5l4.5 4.5L19 7"/></svg></span></button>`,
  toggle: `<button data-slot="toggle" type="button" aria-pressed="true" data-state="on" data-variant="outline" data-size="default">Negrito</button>`,
}

const attrStr = (a) => Object.entries(a).filter(([, v]) => v !== undefined && v !== false).map(([k, v]) => (v === true ? k : `${k}="${v}"`)).join(" ")
/** Converte `<loccal-x-y attrs>` em `<tag data-slot=...>` nativo (so CSS). */
function toCss(markup, slug) {
  if (CSS_ONLY[slug]) return CSS_ONLY[slug]
  const bySlug = (name) => {
    // casa o nome do elemento com (slug, parte)
    for (const s of Object.keys(STATIC_SPECS)) {
      if (name === s) return { slug: s }
      for (const p of Object.keys(STATIC_SPECS[s].parts ?? {})) if (name === `${s}-${p}`) return { slug: s, part: p }
    }
  }
  return markup.replace(/<(\/?)loccal-([a-z-]+)([^>]*)>/g, (_, close, name, rest) => {
    const hit = bySlug(name)
    if (!hit) return name === "button" ? (close ? "</button>" : `<button data-slot="button"${/variant="outline"/.test(rest) ? ' data-variant="outline" data-size="default"' : ' data-variant="default" data-size="default"'}>`) : _
    const spec = STATIC_SPECS[hit.slug]
    const tag = hit.part ? spec.parts[hit.part].tag : spec.tag
    if (close) return `</${tag}>`
    const opts = {}
    for (const m of rest.matchAll(/([a-z-]+)="([^"]*)"/g)) opts[m[1]] = m[1] === "value" || m[1] === "max" ? Number(m[2]) : m[2]
    const attrs = hit.part ? getPartProps(hit.slug, hit.part, { state: opts.state }) : getStaticProps(hit.slug, opts)
    const extra = [...rest.matchAll(/(style|for|src|alt|placeholder|name|href|aria-current)="([^"]*)"/g)].map((m) => `${m[1]}="${m[2]}"`).join(" ")
    const inner = hit.slug === "progress" && !hit.part && close === "" ? "" : ""
    void inner
    return `<${tag} ${attrStr(attrs)}${extra ? " " + extra : ""}>`
  }).replace(/(<div data-slot="progress"[^>]*>)<\/div>/, `$1<div data-slot="progress-indicator" style="width:60%"></div></div>`).replace(/<img ([^>]*)>\s*<\/img>/g, "<img $1 />")
}

const NUMERIC = new Set(["value", "max", "rows", "min", "step"])
const BOOL = new Set(["invalid", "disabled", "required", "readonly"])
function convert(markup, target) {
  return markup.replace(/<(\/?)loccal-([a-z-]+)([^>]*)>/g, (_, close, name, rest) => {
    const comp = pascal(name)
    if (close) return `</${comp}>`
    const attrs = rest.replace(/\s([a-z-]+)="([^"]*)"/g, (m, k, v) => {
      if (comp === "Accordion" && k === "value") return target === "vue" ? ` :default-value="['${v}']"` : ` defaultValue={['${v}']}`
      if ((comp === "RadioGroup" || comp === "ToggleGroup") && k === "value") return target === "vue" ? ` default-value="${v}"` : comp === "RadioGroup" ? ` defaultValue="${v}"` : ` defaultValue={['${v}']}`
      if (NUMERIC.has(k) && !Number.isNaN(Number(v))) return target === "vue" ? ` :${k}="${v}"` : ` ${k}={${v}}`
      if (k === "decorative") return target === "vue" ? ` :${k}="${v}"` : ` ${k}={${v}}`
      return m
    })
    return `<${comp}${attrs}>`
  })
}
const used = (markup, target) => [...new Set([...markup.matchAll(/<(?:\/)?loccal-([a-z-]+)/g)].map((m) => pascal(m[1])))].sort()
/** Angular: entradas booleanas e listas viram bindings (atributo vazio chegaria como string). */
const angularize = (m) => m.replace(/<loccal-accordion(?=[\s>])[^>]*>/g, (t) => t.replace(/\scollapsible(?=[\s>])/, ' [collapsible]="true"').replace(/\svalue="([^"]*)"/, " [value]=\"['$1']\"")).replace(/<loccal-toggle-group(?=[\s>])[^>]*>/g, (t) => t.replace(/\svalue="([^"]*)"/, " [value]=\"['$1']\"")).replace(/<loccal-collapsible(?=[\s>])[^>]*>/g, (t) => t.replace(/\sopen(?=[\s>])/, ' [open]="true"'))
const kebabClass = (slug) => pascal(slug) + "Demo"

for (const [slug, markup] of Object.entries(SNIPPETS)) {
  const dir = path.join(out, slug)
  fs.mkdirSync(dir, { recursive: true })
  const imports = used(markup)
  const body = (t) => convert(markup, t).replace(/\n/g, "\n  ")
  const w = (f, s) => fs.writeFileSync(path.join(dir, f), s.replace(/\r?\n/g, "\n"))
  const wc = Object.keys(STATIC_SPECS).includes(slug) ? slug : slug
  void wc
  w("html.html", `${HEAD}${markup}\n`)
  w("css.html", `<!-- So CSS: use \`@loccal/ui/wc/styles.css\` e o markup abaixo, sem JavaScript.${["switch", "checkbox", "toggle", "accordion", "collapsible", "radio-group", "toggle-group"].includes(slug) ? " O estado vem dos atributos; para alternar ao clicar use o custom element." : ""} -->\n${toCss(markup, slug)}\n`)
  w("vue.vue", `<script setup lang="ts">\nimport { ${imports.join(", ")} } from "@loccal/vue"\n</script>\n\n<template>\n  ${body("vue")}\n</template>\n`)
  w("svelte.svelte", `<script lang="ts">\n  import { ${imports.join(", ")} } from "@loccal/svelte"\n</script>\n\n${convert(markup, "svelte")}\n`)
  const cls = imports.map((c) => `Loccal${c}Component`)
  w("angular.ts", `import { Component } from "@angular/core"\nimport { ${cls.join(", ")} } from "@loccal/angular"\n\n@Component({\n  selector: "app-${slug}-demo",\n  imports: [${cls.join(", ")}],\n  template: \`\n    ${angularize(markup).replace(/\n/g, "\n    ").replace(/\s(value|max|rows)="(\d+)"/g, ' [$1]="$2"').replace(/\sdecorative="false"/g, ' [decorative]="false"')}\n  \`,\n})\nexport class ${kebabClass(slug)} {}\n`)
}
console.log(`snippets: ${Object.keys(SNIPPETS).length}`)
