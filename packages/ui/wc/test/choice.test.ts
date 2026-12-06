import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import { cleanup, key, mount, tick } from "./helpers.ts"

afterEach(cleanup)
const radios = (attrs = "") => `<loccal-radio-group ${attrs}><loccal-radio-group-item value="a">A</loccal-radio-group-item><loccal-radio-group-item value="b">B</loccal-radio-group-item><loccal-radio-group-item value="c" disabled>C</loccal-radio-group-item></loccal-radio-group>`
const btns = (r: HTMLElement) => Array.from(r.querySelectorAll("button")) as HTMLButtonElement[]

describe("radio-group (custom element)", () => {
  it("ARIA, selecao inicial e roving tabindex", async () => {
    const r = mount<HTMLElement>(radios(`value="b"`))
    await tick()
    const [a, b, c] = btns(r)
    expect(r.getAttribute("role")).toBe("radiogroup")
    expect(b!.getAttribute("role")).toBe("radio")
    expect(b!.getAttribute("aria-checked")).toBe("true")
    expect(a!.getAttribute("aria-checked")).toBe("false")
    expect([a!.tabIndex, b!.tabIndex]).toEqual([-1, 0])
    expect(c!.disabled).toBe(true)
  })
  it("clique seleciona, emite e nao desmarca; sem valor o primeiro e tabulavel", async () => {
    const r = mount<HTMLElement>(radios())
    await tick()
    const [a, b] = btns(r)
    expect(a!.tabIndex).toBe(0)
    let v: unknown
    r.addEventListener("loccal-value-change", (e: any) => (v = e.detail.value))
    b!.click()
    expect(v).toBe("b")
    expect(r.getAttribute("value")).toBe("b")
    b!.click()
    expect(b!.getAttribute("aria-checked")).toBe("true")
    expect(b!.tabIndex).toBe(0)
  })
  it("setas movem e marcam, pulando desabilitado, com volta ao inicio", async () => {
    const r = mount<HTMLElement>(radios(`value="a"`))
    await tick()
    const [a, b] = btns(r)
    a!.focus()
    key(a!, "ArrowRight")
    expect(document.activeElement).toBe(b)
    expect(b!.getAttribute("aria-checked")).toBe("true")
    key(b!, "ArrowDown")
    expect(document.activeElement).toBe(a)
    expect(a!.getAttribute("aria-checked")).toBe("true")
    key(a!, "End")
    expect(document.activeElement).toBe(b)
  })
})

describe("toggle-group (custom element)", () => {
  const tg = (attrs = "") => `<loccal-toggle-group ${attrs}><loccal-toggle-group-item value="x">X</loccal-toggle-group-item><loccal-toggle-group-item value="y">Y</loccal-toggle-group-item></loccal-toggle-group>`
  it("multiple acumula; aria-pressed; evento com lista", async () => {
    const r = mount<HTMLElement>(tg())
    await tick()
    const [x, y] = btns(r)
    let v: unknown
    r.addEventListener("loccal-value-change", (e: any) => (v = e.detail.value))
    x!.click()
    y!.click()
    expect(x!.getAttribute("aria-pressed")).toBe("true")
    expect(v).toEqual(["x", "y"])
    x!.click()
    expect(x!.getAttribute("aria-pressed")).toBe("false")
  })
  it("single troca e desmarca; setas movem so o foco", async () => {
    const r = mount<HTMLElement>(tg(`type="single" value="x"`))
    await tick()
    const [x, y] = btns(r)
    y!.click()
    expect(x!.getAttribute("aria-pressed")).toBe("false")
    expect(y!.getAttribute("aria-pressed")).toBe("true")
    y!.click()
    expect(y!.getAttribute("aria-pressed")).toBe("false")
    x!.focus()
    key(x!, "ArrowRight")
    expect(document.activeElement).toBe(y)
    expect(y!.getAttribute("aria-pressed")).toBe("false")
  })
  it("reconexao nao duplica botoes", async () => {
    const r = mount<HTMLElement>(tg())
    await tick()
    const p = r.parentElement!
    r.remove()
    p.append(r)
    await tick()
    expect(btns(r).length).toBe(2)
  })
})
