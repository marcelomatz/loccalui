import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import { cleanup, key, mount, tick, useLocale } from "./helpers.ts"

afterEach(cleanup)

describe("onda 1: estaticos", () => {
  it("badge e card recebem data-slot e variante", async () => {
    const r = mount<HTMLElement>(`<div><loccal-badge variant="outline">Novo</loccal-badge><loccal-card><loccal-card-header><loccal-card-title>T</loccal-card-title></loccal-card-header></loccal-card></div>`)
    await tick()
    expect(r.querySelector("loccal-badge")!.getAttribute("data-variant")).toBe("outline")
    expect(r.querySelector("loccal-card")!.getAttribute("data-slot")).toBe("card")
    expect(r.querySelector("loccal-card-title")!.getAttribute("data-slot")).toBe("card-title")
  })

  it("separator e decorativo (role=none) e semantico com decorative=false", async () => {
    const r = mount<HTMLElement>(`<div><loccal-separator></loccal-separator><loccal-separator decorative="false" orientation="vertical"></loccal-separator></div>`)
    await tick()
    const [a, b] = Array.from(r.querySelectorAll("loccal-separator"))
    expect(a!.getAttribute("role")).toBe("none")
    expect(b!.getAttribute("role")).toBe("separator")
    expect(b!.getAttribute("aria-orientation")).toBe("vertical")
  })

  it("spinner anuncia o texto do idioma e reage a labels", async () => {
    useLocale("en-US")
    const r = mount<HTMLElement>(`<loccal-spinner></loccal-spinner>`)
    await tick()
    expect(r.getAttribute("role")).toBe("status")
    expect(r.getAttribute("aria-label")).toBe("Loading")
    ;(r as any).labels = { loading: "Aguarde" }
    expect(r.getAttribute("aria-label")).toBe("Aguarde")
  })

  it("progress: ARIA, indicador e indeterminado", async () => {
    const r = mount<HTMLElement>(`<loccal-progress value="30"></loccal-progress>`)
    await tick()
    expect(r.getAttribute("role")).toBe("progressbar")
    expect(r.getAttribute("aria-valuenow")).toBe("30")
    const bar = r.querySelector("[data-slot=progress-indicator]")!
    expect(bar.getAttribute("style")).toBe("width:30%")
    r.removeAttribute("value")
    expect(r.getAttribute("data-state")).toBe("indeterminate")
    expect(r.hasAttribute("aria-valuenow")).toBe(false)
    expect(bar.hasAttribute("style")).toBe(false)
  })

  it("tabela: papeis ARIA nos elementos que nao sao de tabela nativa", async () => {
    const r = mount<HTMLElement>(`<loccal-table><loccal-table-header><loccal-table-row><loccal-table-head>A</loccal-table-head></loccal-table-row></loccal-table-header><loccal-table-body><loccal-table-row><loccal-table-cell>1</loccal-table-cell></loccal-table-row></loccal-table-body></loccal-table>`)
    await tick()
    expect(r.getAttribute("role")).toBe("table")
    expect(r.querySelector("loccal-table-head")!.getAttribute("role")).toBe("columnheader")
    expect(r.querySelector("loccal-table-cell")!.getAttribute("role")).toBe("cell")
    expect(r.querySelector("loccal-table-body")!.getAttribute("role")).toBe("rowgroup")
  })

  it("avatar: cria o img e o esconde quando a imagem falha", async () => {
    const r = mount<HTMLElement>(`<loccal-avatar><loccal-avatar-image src="x.png" alt="Ana"></loccal-avatar-image><loccal-avatar-fallback>AN</loccal-avatar-fallback></loccal-avatar>`)
    await tick()
    const img = r.querySelector("img")!
    expect(img.getAttribute("data-slot")).toBe("avatar-image")
    expect(img.alt).toBe("Ana")
    img.dispatchEvent(new Event("error"))
    expect(img.hidden).toBe(true)
  })

  it("alert tem role=alert e variante", async () => {
    const r = mount<HTMLElement>(`<loccal-alert variant="destructive"></loccal-alert>`)
    await tick()
    expect(r.getAttribute("role")).toBe("alert")
    expect(r.getAttribute("data-variant")).toBe("destructive")
  })
})

describe("onda 1: formularios", () => {
  it("input envolve um <input> nativo, encaminha atributos e expoe value", async () => {
    const r = mount<any>(`<loccal-input name="nome" placeholder="Nome" required invalid></loccal-input>`)
    await tick()
    const inner = r.querySelector("input")
    expect(inner.getAttribute("data-slot")).toBe("input")
    expect(inner.name).toBe("nome")
    expect(inner.required).toBe(true)
    expect(inner.getAttribute("aria-invalid")).toBe("true")
    r.value = "Ana"
    expect(inner.value).toBe("Ana")
    r.setAttribute("disabled", "")
    expect(inner.disabled).toBe(true)
  })

  it("textarea envolve <textarea>", async () => {
    const r = mount<any>(`<loccal-textarea rows="3"></loccal-textarea>`)
    await tick()
    expect(r.querySelector("textarea")!.getAttribute("rows")).toBe("3")
  })

  it("switch: clique alterna, emite evento, ARIA e foco por teclado nativo", async () => {
    const r = mount<any>(`<loccal-switch></loccal-switch>`)
    await tick()
    const btn = r.querySelector("button")
    expect(btn.getAttribute("role")).toBe("switch")
    expect(btn.getAttribute("aria-checked")).toBe("false")
    const seen: boolean[] = []
    r.addEventListener("loccal-checked-change", (e: any) => seen.push(e.detail.checked))
    btn.click()
    expect(btn.getAttribute("aria-checked")).toBe("true")
    expect(r.hasAttribute("checked")).toBe(true)
    btn.click()
    expect(seen).toEqual([true, false])
    btn.focus()
    expect(document.activeElement).toBe(btn)
  })

  it("checkbox: indeterminado -> mixed; disabled bloqueia; name cria entrada oculta", async () => {
    const r = mount<any>(`<loccal-checkbox checked="indeterminate" name="ok"></loccal-checkbox>`)
    await tick()
    const btn = r.querySelector("button")
    expect(btn.getAttribute("aria-checked")).toBe("mixed")
    btn.click()
    expect(btn.getAttribute("aria-checked")).toBe("true")
    expect(r.querySelector("input[name=ok]").checked).toBe(true)
    expect(btn.querySelector("svg")).toBeTruthy()
    r.setAttribute("disabled", "")
    btn.click()
    expect(btn.getAttribute("aria-checked")).toBe("true")
    expect(btn.disabled).toBe(true)
  })

  it("toggle: aria-pressed alterna e emite loccal-pressed-change", async () => {
    const r = mount<any>(`<loccal-toggle variant="outline">B</loccal-toggle>`)
    await tick()
    await tick()
    const btn = r.querySelector("button")
    expect(btn.getAttribute("aria-pressed")).toBe("false")
    let pressed: boolean | undefined
    r.addEventListener("loccal-pressed-change", (e: any) => (pressed = e.detail.pressed))
    btn.click()
    expect(btn.getAttribute("aria-pressed")).toBe("true")
    expect(btn.getAttribute("data-state")).toBe("on")
    expect(pressed).toBe(true)
    key(btn, "Enter")
  })
})

describe("onda 1: reconexao", () => {
  it("mover o elemento no DOM nao duplica o botao interno", async () => {
    const r = mount<any>(`<div><loccal-switch></loccal-switch><loccal-toggle>t</loccal-toggle><loccal-checkbox></loccal-checkbox></div>`)
    await tick()
    for (const el of Array.from(r.children) as HTMLElement[]) {
      const parent = el.parentElement!
      el.remove()
      parent.append(el)
    }
    await tick()
    for (const el of Array.from(r.children) as HTMLElement[]) expect(el.querySelectorAll("button").length).toBe(1)
    const sw = r.querySelector("loccal-switch button")
    sw.click()
    expect(sw.getAttribute("aria-checked")).toBe("true")
  })
})

describe("onda 2 estaticos: breadcrumb, pagination, timeline, scroll-area", () => {
  it("breadcrumb: papeis de navegacao e lista; link envolve <a> com href; pagina atual", async () => {
    useLocale("pt-BR")
    const r = mount<HTMLElement>(`<loccal-breadcrumb><loccal-breadcrumb-list><loccal-breadcrumb-item><loccal-breadcrumb-link href="/">Inicio</loccal-breadcrumb-link></loccal-breadcrumb-item><loccal-breadcrumb-item><loccal-breadcrumb-page>Atual</loccal-breadcrumb-page></loccal-breadcrumb-item></loccal-breadcrumb-list></loccal-breadcrumb>`)
    await tick()
    expect(r.getAttribute("role")).toBe("navigation")
    expect(r.getAttribute("aria-label")).toBe("Trilha de navegação")
    expect(r.querySelector("loccal-breadcrumb-list")!.getAttribute("role")).toBe("list")
    expect(r.querySelector("loccal-breadcrumb-item")!.getAttribute("role")).toBe("listitem")
    const a = r.querySelector("a")!
    expect(a.getAttribute("href")).toBe("/")
    expect(a.getAttribute("data-slot")).toBe("breadcrumb-link")
    expect(r.querySelector("loccal-breadcrumb-page")!.getAttribute("aria-current")).toBe("page")
  })
  it("pagination: aria-current no link e reconexao nao duplica o <a>", async () => {
    const r = mount<HTMLElement>(`<div><loccal-pagination-link href="?p=2" aria-current="page">2</loccal-pagination-link></div>`)
    await tick()
    const el = r.firstElementChild as HTMLElement
    r.append(el)
    await tick()
    expect(el.querySelectorAll("a").length).toBe(1)
    expect(el.querySelector("a")!.getAttribute("aria-current")).toBe("page")
    el.setAttribute("href", "?p=3")
    expect(el.querySelector("a")!.getAttribute("href")).toBe("?p=3")
  })
  it("scroll-area e focavel; timeline e lista", async () => {
    const r = mount<HTMLElement>(`<div><loccal-scroll-area orientation="horizontal"></loccal-scroll-area><loccal-timeline><loccal-timeline-item><loccal-timeline-marker></loccal-timeline-marker></loccal-timeline-item></loccal-timeline></div>`)
    await tick()
    expect(r.querySelector("loccal-scroll-area")!.getAttribute("tabindex")).toBe("0")
    expect(r.querySelector("loccal-scroll-area")!.getAttribute("data-orientation")).toBe("horizontal")
    expect(r.querySelector("loccal-timeline")!.getAttribute("role")).toBe("list")
    expect(r.querySelector("loccal-timeline-marker")!.getAttribute("aria-hidden")).toBe("true")
  })
})
