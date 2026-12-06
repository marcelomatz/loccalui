import { afterEach, describe, expect, it } from "vitest"
import "../src/index.ts"
import type { LoccalSelect } from "../src/select.ts"
import type { LoccalTabs } from "../src/tabs.ts"
import { cleanup, key, mount, tick, useLocale } from "./helpers.ts"

afterEach(cleanup)

const selectHtml = `<form><loccal-select name="shell" placeholder="Escolha">
  <option value="bash">Bash</option><option value="cmd" disabled>Command Prompt</option><option value="pwsh">PowerShell</option><option value="zsh">Zsh</option>
</loccal-select></form>`

function sel() {
  const form = mount<HTMLFormElement>(selectHtml)
  const s = form.querySelector("loccal-select") as LoccalSelect
  return { form, s, trigger: s.querySelector("[data-part=trigger]") as HTMLButtonElement, list: s.querySelector("[data-part=listbox]") as HTMLElement }
}

describe("loccal-select", () => {
  it("monta combobox/listbox/opcoes a partir de <option> e mostra o placeholder", () => {
    const { s, trigger, list } = sel()
    expect(trigger.getAttribute("role")).toBe("combobox")
    expect(trigger.getAttribute("aria-haspopup")).toBe("listbox")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(list.hidden).toBe(true)
    expect(list.querySelectorAll("[role=option]").length).toBe(4)
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("Escolha")
    expect(s.querySelector("option")).toBeNull()
  })

  it("teclado: Enter abre, setas movem (pulam desabilitada), Enter seleciona, foco volta ao gatilho", async () => {
    const { s, trigger, list } = sel()
    trigger.focus()
    key(trigger, "Enter")
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(list.hidden).toBe(false)
    const opts = () => Array.from(list.querySelectorAll<HTMLElement>("[role=option]"))
    expect(opts()[0].dataset.highlighted).toBe("true")
    key(trigger, "ArrowDown")
    expect(opts()[2].dataset.highlighted).toBe("true")
    expect(trigger.getAttribute("aria-activedescendant")).toBe(opts()[2].id)
    key(trigger, "Enter")
    expect(s.value).toBe("pwsh")
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("PowerShell")
    expect(list.hidden).toBe(true)
    expect(opts()[2].getAttribute("aria-selected")).toBe("true")
  })

  it("ESC fecha sem alterar; type-ahead; Home/End", () => {
    const { s, trigger } = sel()
    key(trigger, "ArrowDown")
    key(trigger, "End")
    key(trigger, "Escape")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(s.value).toBeUndefined()
    key(trigger, "z")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(s.value).toBe("zsh")
  })

  it("clique seleciona, emite loccal-value-change e change; input hidden vai no FormData", () => {
    const { form, s, trigger, list } = sel()
    const events: string[] = []
    s.addEventListener("loccal-value-change", (e) => events.push((e as CustomEvent).detail.value))
    let changed = 0
    s.addEventListener("change", () => changed++)
    trigger.click()
    list.querySelectorAll<HTMLElement>("[role=option]")[3].click()
    expect(events).toEqual(["zsh"])
    expect(changed).toBe(1)
    expect(new FormData(form).get("shell")).toBe("zsh")
  })

  it("opcao desabilitada nao seleciona; clique fora fecha", async () => {
    const { s, trigger, list } = sel()
    trigger.click()
    list.querySelectorAll<HTMLElement>("[role=option]")[1].click()
    expect(s.value).toBeUndefined()
    document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }))
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
  })

  it("atributo value, propriedade options e disabled", () => {
    const { s, trigger } = sel()
    s.setAttribute("value", "bash")
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("Bash")
    s.options = [{ value: "a", label: "Alfa" }]
    expect(s.querySelectorAll("[role=option]").length).toBe(1)
    expect(s.value).toBeUndefined()
    s.setAttribute("disabled", "")
    expect(trigger.disabled).toBe(true)
  })

  it("placeholder padrao e textos vazios vem de labels nos 3 idiomas", () => {
    const s = mount<LoccalSelect>(`<loccal-select></loccal-select>`)
    useLocale("pt-BR")
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("Selecione")
    expect(s.querySelector("[data-part=empty]")!.textContent).toBe("Sem opções")
    useLocale("en-US")
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("Select")
    useLocale("es-ES")
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("Seleccione")
    s.labels = { placeholder: "Pick" }
    expect(s.querySelector("[data-part=value]")!.textContent).toBe("Pick")
  })
})

const tabsHtml = `<loccal-tabs value="b">
  <div data-part="list">
    <button data-part="tab" data-value="a">A</button><button data-part="tab" data-value="b">B</button>
    <button data-part="tab" data-value="x" disabled>X</button><button data-part="tab" data-value="c">C</button>
  </div>
  <div data-part="panel" data-value="a">PA</div><div data-part="panel" data-value="b">PB</div>
  <div data-part="panel" data-value="x">PX</div><div data-part="panel" data-value="c">PC</div>
</loccal-tabs>`

describe("loccal-tabs", () => {
  const get = () => {
    const t = mount<LoccalTabs>(tabsHtml)
    const tab = (v: string) => t.querySelector<HTMLElement>(`[data-part=tab][data-value=${v}]`)!
    const panel = (v: string) => t.querySelector<HTMLElement>(`[data-part=panel][data-value=${v}]`)!
    return { t, tab, panel, list: t.querySelector("[data-part=list]")! }
  }

  it("ARIA: tablist/tab/tabpanel ligados, roving tabindex, so o painel ativo visivel", () => {
    const { tab, panel, list } = get()
    expect(list.getAttribute("role")).toBe("tablist")
    expect(tab("b").getAttribute("aria-selected")).toBe("true")
    expect(tab("b").tabIndex).toBe(0)
    expect(tab("a").tabIndex).toBe(-1)
    expect(panel("b").hidden).toBe(false)
    expect(panel("a").hidden).toBe(true)
    expect(panel("b").getAttribute("aria-labelledby")).toBe(tab("b").id)
    expect(tab("b").getAttribute("aria-controls")).toBe(panel("b").id)
  })

  it("setas ativam e movem o foco, pulam desabilitada, circulam; Home/End", async () => {
    const { t, tab } = get()
    const seen: string[] = []
    t.addEventListener("loccal-value-change", (e) => seen.push((e as CustomEvent).detail.value))
    tab("b").focus()
    key(tab("b"), "ArrowRight")
    await tick()
    expect(t.value).toBe("c")
    expect(document.activeElement).toBe(tab("c"))
    key(tab("c"), "ArrowRight")
    await tick()
    expect(t.value).toBe("a")
    key(tab("a"), "End")
    expect(t.value).toBe("c")
    key(tab("c"), "Home")
    expect(t.value).toBe("a")
    expect(seen).toEqual(["c", "a", "c", "a"])
  })

  it("clique seleciona; desabilitada nao; activation=manual exige Enter", async () => {
    const { t, tab } = get()
    tab("a").click()
    expect(t.value).toBe("a")
    tab("x").click()
    expect(t.value).toBe("a")
    t.setAttribute("activation", "manual")
    tab("a").focus()
    key(tab("a"), "ArrowRight")
    await tick()
    expect(t.value).toBe("a")
    key(tab("b"), "Enter")
    expect(t.value).toBe("b")
  })

  it("orientation vertical usa ArrowDown; aria-label da lista vem de labels", () => {
    const { t, tab, list } = get()
    t.setAttribute("orientation", "vertical")
    expect(list.getAttribute("aria-orientation")).toBe("vertical")
    key(tab("b"), "ArrowRight")
    expect(t.value).toBe("b")
    key(tab("b"), "ArrowDown")
    expect(t.value).toBe("c")
    useLocale("en-US")
    expect(list.getAttribute("aria-label")).toBe("Tabs")
  })
})
