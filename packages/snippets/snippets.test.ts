// Todo exemplo de codigo exibido no site (examples/snippets/<componente>/<alvo>) precisa montar de verdade:
// HTML executa os custom elements, CSS usa apenas seletores que existem em wc.css, Vue/Svelte/Angular sao compilados e renderizados.
import "@angular/compiler"
import { Component, provideZonelessChangeDetection, type Type } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing"
import { createApp, nextTick } from "vue"
import { mount, unmount } from "svelte"
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import nodePath from "node:path"
import { readFileSync, readdirSync, existsSync } from "node:fs"
import { resetLocale } from "@loccal/core"
import "@loccal/ui/wc"

const ROOT = process.cwd().split(String.fromCharCode(92)).join("/") // vitest roda em packages/
const SNIP = nodePath.resolve(ROOT, "examples/snippets").split(String.fromCharCode(92)).join("/")
const file = (slug: string, f: string) => `${SNIP}/${slug}/${f}`
const read = (slug: string, f: string) => readFileSync(file(slug, f), "utf8")
const wcCss = readFileSync(`${ROOT}/ui/wc/src/styles/wc.css`, "utf8")
const loaders = {
  next: import.meta.glob("../examples/next/app/page.tsx"),
  vue: import.meta.glob("../examples/snippets/*/vue.vue"),
  svelte: import.meta.glob("../examples/snippets/*/svelte.svelte"),
  angular: import.meta.glob("../examples/snippets/*/angular.ts"),
} as Record<string, Record<string, () => Promise<any>>>
const load = (kind: "vue" | "svelte" | "angular", slug: string, name: string) => {
  const fn = loaders[kind][`../examples/snippets/${slug}/${name}`]
  if (!fn) throw new Error(`exemplo ausente: ${slug}/${name}`)
  return fn()
}
// Partes de texto sem regra propria (herdam do pai).
const UNSTYLED_PARTS = new Set(["option-label", "item-label", "item-value"])
const tick = () => new Promise<void>((r) => setTimeout(r, 0))

// Onda 1 (estaticos e formularios simples): cada exemplo precisa expor o data-slot do componente.
const WAVE1 = ["scrollable", "split-button", "container", "site-footer", "hero", "feature-grid", "pricing", "cta", "testimonials", "faq", "status-page", "docs-layout", "app-shell", "desktop-shell", "site-header", "sidebar", "settings-page", "auth-page", "log-panel", "hash-chain", "settings-layout", "model-list", "command-block", "ai-panel", "pane-tree", "stepper", "radio-group", "toggle-group", "slider", "accordion", "collapsible", "breadcrumb", "pagination", "timeline", "scroll-area", "badge", "card", "label", "separator", "kbd", "spinner", "skeleton", "progress", "alert", "avatar", "empty", "stat", "table", "field", "input-group", "button-group", "connection-status", "metric-grid", "window-frame", "input", "textarea", "switch", "checkbox", "toggle"]
const slugs = ["file-tree", "navigation-menu", "calendar", "data-table", "command", "history-palette", "locale-switch", "shell-picker", "menubar", "dropzone", "number-field", "input-otp", "resizable", "sonner", "tree-view", "dropdown-menu", "context-menu", "popover", "tooltip", "hover-card", "sheet", "drawer", "alert-dialog", "button", "dialog", "select", "tabs", "terminal-tabs", "status-bar", ...WAVE1]
const expectations: Record<string, (root: ParentNode) => void> = {
  button: (r) => expect(r.querySelectorAll("button[data-slot=button]").length).toBeGreaterThanOrEqual(3),
  dialog: (r) => expect(r.querySelector("[role=dialog]")).toBeTruthy(),
  select: (r) => expect(r.querySelector("[role=combobox]")).toBeTruthy(),
  tabs: (r) => expect(r.querySelectorAll("[role=tab]").length).toBe(2),
  "terminal-tabs": (r) => expect(r.querySelectorAll("[role=tab]").length).toBe(2),
  "status-bar": (r) => expect(r.textContent).toContain("main"),
}

expectations.sheet = (r) => expect(r.querySelector("[role=dialog][data-variant=sheet]")).toBeTruthy()
expectations.drawer = (r) => expect(r.querySelector("[role=dialog][data-variant=drawer]")).toBeTruthy()
expectations["alert-dialog"] = (r) => expect(r.querySelector("[role=alertdialog]")).toBeTruthy()
expectations.command = (r) => expect(r.querySelectorAll("[data-slot=command] [role=combobox]").length).toBe(1)
expectations["data-table"] = (r) => expect(r.querySelectorAll("[data-slot=data-table] tbody [data-part=row]").length).toBe(3)
expectations["calendar"] = (r) => expect(r.querySelectorAll("[data-slot=calendar] [data-part=day]").length).toBeGreaterThanOrEqual(28)
expectations["navigation-menu"] = (r) => expect(r.querySelectorAll("[data-slot=navigation-menu] [data-part=trigger]").length).toBe(1)
expectations["file-tree"] = (r) => expect(r.querySelectorAll("[data-slot=file-tree] [role=treeitem]").length).toBe(5)
expectations["history-palette"] = (r) => expect(r.querySelector("[data-slot=command] [role=combobox]")).toBeTruthy()
expectations["locale-switch"] = (r) => expect(r.querySelectorAll("[role=radio]").length).toBe(3)
expectations["shell-picker"] = (r) => expect(r.querySelector("[role=combobox]")).toBeTruthy()
expectations.menubar = (r) => expect(r.querySelectorAll("[role=menubar] [data-part=trigger]").length).toBe(2)
expectations.dropzone = (r) => expect(r.querySelector("[data-slot=dropzone] input[type=file]")).toBeTruthy()
expectations["number-field"] = (r) => expect(r.querySelector("input[role=spinbutton]")).toBeTruthy()
expectations["input-otp"] = (r) => expect(r.querySelectorAll("[data-part=slot]").length).toBe(6)
expectations.resizable = (r) => expect(r.querySelector("[data-part=handle][role=separator]")).toBeTruthy()
expectations.sonner = (r) => expect(r.querySelector("[data-slot=toaster][role=region]")).toBeTruthy()
expectations["tree-view"] = (r) => expect(r.querySelectorAll("[role=treeitem]").length).toBe(4)
expectations["dropdown-menu"] = (r) => expect(r.querySelectorAll("[data-part=content][role=menu] [role=menuitem]").length).toBe(3)
expectations["context-menu"] = (r) => expect(r.querySelectorAll("[data-part=content][role=menu] [role=menuitem]").length).toBe(3)
expectations.popover = (r) => expect(r.querySelector("[data-part=content][role=dialog][hidden]")).toBeTruthy()
expectations.tooltip = (r) => expect(r.querySelector("[data-part=content][role=tooltip][hidden]")).toBeTruthy()
expectations["hover-card"] = (r) => expect(r.querySelector("[data-part=content][hidden]")).toBeTruthy()
for (const slug of WAVE1) expectations[slug] = (r) => expect(r.querySelector(`[data-slot="${slug}"]`), `[data-slot=${slug}]`).toBeTruthy()

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting(), { teardown: { destroyAfterEach: true } })
})
afterEach(() => {
  document.body.innerHTML = ""
  TestBed.resetTestingModule()
  resetLocale()
})

describe("exemplos de codigo do site", () => {
  it("Next: a pagina (Server Component) renderiza no servidor com HTML correto", async () => {
    const { renderToString } = await import("react-dom/server")
    const { createElement } = await import("react")
    const mod = await loaders.next["../examples/next/app/page.tsx"]()
    const html = renderToString(createElement(mod.default))
    expect(html).toContain("data-slot=\"button\"")
    expect(html).toContain("role=\"tablist\"")
    expect(html).toContain("main")
  })

  it("a pasta tem exatamente os componentes com camada vanilla, cada um com os 5 alvos", () => {
    const dirs = readdirSync(SNIP, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
    expect(dirs).toEqual([...slugs].sort())
    for (const s of slugs) for (const f of ["html.html", "css.html", "vue.vue", "svelte.svelte", "angular.ts"]) expect(existsSync(file(s, f)), `${s}/${f}`).toBe(true)
  })

  for (const slug of slugs) {
    describe(slug, () => {
      it("HTML: executa com os custom elements registrados", async () => {
        const markup = read(slug, "html.html").replace(/<link[^>]*>/g, "").replace(/<script[^>]*\ssrc=[^>]*><\/script>/g, "")
        const doc = new DOMParser().parseFromString(`<body>${markup}</body>`, "text/html")
        const scripts = [...doc.querySelectorAll("script")]
        const code = scripts.map((s) => s.textContent ?? "").join("\n").replace(/^\s*import\s+["'][^"']+["'];?\s*$/gm, "")
        scripts.forEach((s) => s.remove())
        doc.querySelectorAll("link").forEach((l) => l.remove())
        const host = document.createElement("div")
        host.innerHTML = doc.body.innerHTML
        document.body.append(host)
        new Function(code).call(globalThis)
        await tick()
        expectations[slug](host)
      })

      it("CSS puro: so usa seletores existentes em wc.css", () => {
        const html = read(slug, "css.html")
        const used = new Set<string>()
        for (const m of html.matchAll(/data-(slot|part|variant|size)="([^"]+)"/g)) used.add(`${m[1]}=${m[2]}`)
        expect(used.size).toBeGreaterThan(0)
        for (const u of used) {
          const [k, v] = u.split("=")
          if ((k === "size" && v === "default") || (k === "part" && UNSTYLED_PARTS.has(v))) continue
          expect(wcCss.includes(`[data-${k}="${v}"]`), `wc.css nao estiliza [data-${k}="${v}"]`).toBe(true)
        }
      })

      it("Vue: compila e monta", async () => {
        const mod = await load("vue", slug, "vue.vue")
        const target = document.createElement("div")
        document.body.append(target)
        const app = createApp(mod.default)
        app.mount(target)
        await nextTick()
        await tick()
        expectations[slug](target)
        app.unmount()
      })

      it("Svelte: compila e monta", async () => {
        const mod = await load("svelte", slug, "svelte.svelte")
        const target = document.createElement("div")
        document.body.append(target)
        const instance = mount(mod.default, { target })
        await tick()
        expectations[slug](target)
        unmount(instance)
      })

      it("Angular: compila (JIT) e renderiza", async () => {
        const mod = (await load("angular", slug, "angular.ts")) as Record<string, Type<unknown>>
        const cmp = Object.values(mod)[0]
        TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] })
        const fixture = TestBed.createComponent(cmp)
        document.body.append(fixture.nativeElement)
        fixture.detectChanges()
        await tick()
        fixture.detectChanges()
        expectations[slug](fixture.nativeElement)
      })
    })
  }
})
