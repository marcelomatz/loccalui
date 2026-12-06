import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import { cleanup, key, mount, tick } from "./helpers.ts"

afterEach(cleanup)

const accordion = (attrs = "") => `<loccal-accordion ${attrs}>
  <loccal-accordion-item value="a"><loccal-accordion-trigger>A</loccal-accordion-trigger><loccal-accordion-content>conteudo a</loccal-accordion-content></loccal-accordion-item>
  <loccal-accordion-item value="b"><loccal-accordion-trigger>B</loccal-accordion-trigger><loccal-accordion-content>conteudo b</loccal-accordion-content></loccal-accordion-item>
</loccal-accordion>`

describe("accordion (custom element)", () => {
  it("ARIA: gatilho controla regiao rotulada; fechado fica hidden", async () => {
    const r = mount<HTMLElement>(accordion(`value="a"`))
    await tick()
    const [ta, tb] = Array.from(r.querySelectorAll("button"))
    const [ca, cb] = Array.from(r.querySelectorAll("loccal-accordion-content"))
    expect(ta!.getAttribute("aria-expanded")).toBe("true")
    expect(tb!.getAttribute("aria-expanded")).toBe("false")
    expect(ta!.getAttribute("aria-controls")).toBe(ca!.id)
    expect(ca!.getAttribute("aria-labelledby")).toBe(ta!.id)
    expect(ca!.getAttribute("role")).toBe("region")
    expect(ca!.hasAttribute("hidden")).toBe(false)
    expect(cb!.hasAttribute("hidden")).toBe(true)
  })
  it("type=single: abrir B fecha A e emite loccal-open-change", async () => {
    const r = mount<HTMLElement>(accordion(`type="single" value="a"`))
    await tick()
    let detail: any
    r.addEventListener("loccal-open-change", (e: any) => (detail = e.detail))
    const [ta, tb] = Array.from(r.querySelectorAll("button"))
    tb!.click()
    expect(ta!.getAttribute("aria-expanded")).toBe("false")
    expect(tb!.getAttribute("aria-expanded")).toBe("true")
    expect(detail.value).toEqual(["b"])
    expect(r.getAttribute("value")).toBe("b")
    tb!.click() // single sem collapsible nao fecha
    expect(tb!.getAttribute("aria-expanded")).toBe("true")
  })
  it("type=single collapsible permite fechar; multiple abre varios", async () => {
    const s = mount<HTMLElement>(accordion(`type="single" collapsible value="a"`))
    await tick()
    s.querySelector("button")!.click()
    expect(s.querySelector("button")!.getAttribute("aria-expanded")).toBe("false")
    cleanup()
    const m = mount<HTMLElement>(accordion())
    await tick()
    const [a, b] = Array.from(m.querySelectorAll("button"))
    a!.click()
    b!.click()
    expect([a, b].every((x) => x!.getAttribute("aria-expanded") === "true")).toBe(true)
  })
  it("teclado: setas, Home e End movem o foco entre gatilhos", async () => {
    const r = mount<HTMLElement>(accordion())
    await tick()
    const [a, b] = Array.from(r.querySelectorAll("button")) as HTMLButtonElement[]
    a!.focus()
    key(a!, "ArrowDown")
    expect(document.activeElement).toBe(b)
    key(b!, "ArrowDown")
    expect(document.activeElement).toBe(a)
    key(a!, "End")
    expect(document.activeElement).toBe(b)
    key(b!, "Home")
    expect(document.activeElement).toBe(a)
  })
  it("disabled bloqueia; reconexao nao duplica botoes", async () => {
    const r = mount<HTMLElement>(accordion(`disabled`))
    await tick()
    const btn = r.querySelector("button")!
    btn.click()
    expect(btn.disabled).toBe(true)
    expect(btn.getAttribute("aria-expanded")).toBe("false")
    const p = r.parentElement!
    r.remove()
    p.append(r)
    await tick()
    expect(r.querySelectorAll("button").length).toBe(2)
  })
})

describe("collapsible (custom element)", () => {
  it("alterna open, aria-expanded e hidden", async () => {
    const r = mount<HTMLElement>(`<loccal-collapsible><loccal-collapsible-trigger>Mais</loccal-collapsible-trigger><loccal-collapsible-content>x</loccal-collapsible-content></loccal-collapsible>`)
    await tick()
    const btn = r.querySelector("button")!
    const content = r.querySelector("loccal-collapsible-content")!
    expect(btn.getAttribute("aria-expanded")).toBe("false")
    expect(content.hasAttribute("hidden")).toBe(true)
    let open: boolean | undefined
    r.addEventListener("loccal-open-change", (e: any) => (open = e.detail.open))
    btn.click()
    expect(r.hasAttribute("open")).toBe(true)
    expect(content.hasAttribute("hidden")).toBe(false)
    expect(open).toBe(true)
    expect(r.getAttribute("data-state")).toBe("open")
    r.removeAttribute("open")
    expect(btn.getAttribute("aria-expanded")).toBe("false")
  })
})

describe("sheet, drawer e alert-dialog (variantes do dialog)", () => {
  const html = (tag: string, extra = "") => `<${tag} ${extra}><button data-part="trigger" id="t">Abrir</button><div data-part="content"><h2 data-part="title">T</h2><button id="ok">OK</button></div></${tag}>`
  it("sheet: data-variant, data-side e role=dialog", async () => {
    const r = mount<any>(html("loccal-sheet", `side="left"`))
    await tick()
    const c = r.querySelector("[data-part=content]")
    expect(c.getAttribute("role")).toBe("dialog")
    expect(c.getAttribute("data-variant")).toBe("sheet")
    expect(c.getAttribute("data-side")).toBe("left")
  })
  it("drawer: lado padrao inferior", async () => {
    const r = mount<any>(html("loccal-drawer"))
    await tick()
    expect(r.querySelector("[data-part=content]").getAttribute("data-side")).toBe("bottom")
  })
  it("alert-dialog: role=alertdialog, nao fecha fora, ESC fecha", async () => {
    const r = mount<any>(html("loccal-alert-dialog", "open"))
    await tick()
    const c = r.querySelector("[data-part=content]")
    expect(c.getAttribute("role")).toBe("alertdialog")
    expect(c.hasAttribute("hidden")).toBe(false)
    r.querySelector("[data-part=backdrop]").dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }))
    r.querySelector("[data-part=backdrop]").click()
    expect(r.open).toBe(true)
    key(c, "Escape")
    expect(r.open).toBe(false)
  })
})
