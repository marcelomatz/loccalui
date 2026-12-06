import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import type { LoccalTerminalTabs } from "../src/terminal-tabs.ts"
import type { LoccalStatusBar } from "../src/status-bar.ts"
import { cleanup, key, mount, tick, useLocale } from "./helpers.ts"

afterEach(cleanup)

const tabs = () => [
  { id: "1", title: "bash" },
  { id: "2", title: "pwsh" },
  { id: "3", title: "zsh", status: "exited" as const },
]

function tt() {
  const el = mount<LoccalTerminalTabs>(`<loccal-terminal-tabs></loccal-terminal-tabs>`)
  el.tabs = tabs()
  const tab = (id: string) => el.querySelector<HTMLElement>(`[data-part=tab][data-id="${id}"]`)!
  const titles = () => Array.from(el.querySelectorAll("[data-part=tab] [data-part=title]")).map((n) => n.textContent)
  return { el, tab, titles }
}

describe("loccal-terminal-tabs", () => {
  it("renderiza tablist com abas, status e primeira ativa", () => {
    const { el, tab } = tt()
    expect(el.querySelector("[data-part=list]")!.getAttribute("role")).toBe("tablist")
    expect(tab("1").getAttribute("aria-selected")).toBe("true")
    expect(tab("1").tabIndex).toBe(0)
    expect(tab("2").tabIndex).toBe(-1)
    expect(tab("3").querySelector("[data-part=status]")!.getAttribute("data-status")).toBe("exited")
  })

  it("clique e setas selecionam e emitem loccal-select; Home/End", async () => {
    const { el, tab } = tt()
    const ids: string[] = []
    el.addEventListener("loccal-select", (e) => ids.push((e as CustomEvent).detail.id))
    tab("2").click()
    key(tab("2"), "ArrowRight")
    key(tab("3"), "Home")
    await tick()
    expect(ids).toEqual(["2", "3", "1"])
    expect(el.getAttribute("active-id")).toBe("1")
  })

  it("fechar por botao e por Delete: vizinha fica ativa; emite loccal-close", () => {
    const { el, tab, titles } = tt()
    const closed: string[] = []
    el.addEventListener("loccal-close", (e) => closed.push((e as CustomEvent).detail.id))
    tab("2").click()
    key(tab("2"), "Delete")
    expect(closed).toEqual(["2"])
    expect(titles()).toEqual(["bash", "zsh"])
    expect(el.querySelector("[data-part=tab][aria-selected=true]")!.getAttribute("data-id")).toBe("3")
    el.querySelector<HTMLElement>("[data-part=tab][data-id='3'] [data-part=close]")!.click()
    expect(closed).toEqual(["2", "3"])
  })

  it("F2 e duplo clique renomeiam; Enter confirma, Esc cancela; digitar nao perde o campo", async () => {
    const { el, tab, titles } = tt()
    const renamed: unknown[] = []
    el.addEventListener("loccal-rename", (e) => renamed.push((e as CustomEvent).detail))
    tab("1").dispatchEvent(new MouseEvent("dblclick", { bubbles: true }))
    const input = () => el.querySelector<HTMLInputElement>("[data-part=rename-input]")!
    await tick()
    const first = input()
    expect(document.activeElement).toBe(first)
    expect(first.value).toBe("bash")
    first.value = "build"
    first.dispatchEvent(new Event("input", { bubbles: true }))
    expect(input()).toBe(first)
    key(first, "Enter")
    expect(titles()[0]).toBe("build")
    expect(renamed).toEqual([{ id: "1", title: "build" }])
    key(tab("1"), "F2")
    key(input(), "Escape")
    expect(el.querySelector("[data-part=rename-input]")).toBeNull()
    expect(titles()[0]).toBe("build")
  })

  it("Alt+seta reordena e emite loccal-reorder", () => {
    const { el, tab, titles } = tt()
    let order: string[] = []
    el.addEventListener("loccal-reorder", (e) => (order = (e as CustomEvent).detail.tabs.map((t: { id: string }) => t.id)))
    key(tab("1"), "ArrowRight", { altKey: true })
    expect(order).toEqual(["2", "1", "3"])
    expect(titles()).toEqual(["pwsh", "bash", "zsh"])
  })

  it("botao novo emite loccal-new; rotulos acessiveis nos 3 idiomas", () => {
    const { el } = tt()
    let n = 0
    el.addEventListener("loccal-new", () => n++)
    const btn = el.querySelector<HTMLElement>("[data-part=new]")!
    btn.click()
    expect(n).toBe(1)
    useLocale("pt-BR")
    expect(btn.getAttribute("aria-label")).toBe("Nova aba")
    useLocale("en-US")
    expect(btn.getAttribute("aria-label")).toBe("New tab")
    expect(el.querySelector("[data-part=close]")!.getAttribute("aria-label")).toBe("Close tab: bash")
    useLocale("es-ES")
    expect(btn.getAttribute("aria-label")).toBe("Nueva pestaña")
  })
})

describe("loccal-status-bar", () => {
  it("renderiza grupos inicio/fim com valores formatados e tons", () => {
    const sb = mount<LoccalStatusBar>(`<loccal-status-bar locale="en-US"></loccal-status-bar>`)
    sb.items = [
      { id: "git", label: "git", value: "main" },
      { id: "cols", value: 12345, align: "end", tone: "warning", title: "colunas" },
    ]
    expect(sb.getAttribute("role")).toBe("group")
    expect(sb.getAttribute("aria-label")).toBe("Status bar")
    const groups = sb.querySelectorAll("[data-part=group]")
    expect(groups[0].textContent).toContain("main")
    expect(groups[1].querySelector("[data-part=item-value]")!.textContent).toBe("12,345")
    expect(groups[1].querySelector("[data-part=item]")!.getAttribute("data-tone")).toBe("warning")
  })

  it("item interativo: clique e Enter emitem loccal-item-click; idioma troca o aria-label", () => {
    const sb = mount<LoccalStatusBar>(`<loccal-status-bar></loccal-status-bar>`)
    sb.items = [{ id: "shell", value: "pwsh", interactive: true }]
    const ids: string[] = []
    sb.addEventListener("loccal-item-click", (e) => ids.push((e as CustomEvent).detail.id))
    const item = sb.querySelector<HTMLElement>("[data-part=item]")!
    item.click()
    key(item, "Enter")
    expect(ids).toEqual(["shell", "shell"])
    useLocale("es-ES")
    expect(sb.getAttribute("aria-label")).toBe("Barra de estado")
  })
})
