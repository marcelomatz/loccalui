import { afterEach, describe, expect, it } from "vitest"
import { flushSync, mount, tick, unmount } from "svelte"
import { resetLocale, setLocale } from "@loccal/core"
import { Button, StatusBar } from "../src/index.ts"
import DialogFx from "./DialogFx.svelte"
import SelectFx from "./SelectFx.svelte"
import TabsFx from "./TabsFx.svelte"
import TermFx from "./TermFx.svelte"

const mounted: ReturnType<typeof mount>[] = []
async function show(component: unknown, props: Record<string, unknown> = {}) {
  const host = document.createElement("div")
  document.body.append(host)
  mounted.push(mount(component as never, { target: host, props }))
  await flush()
  return host
}
const flush = async () => {
  flushSync()
  await tick()
  await new Promise((r) => setTimeout(r, 5))
  flushSync()
}
const key = async (el: Element, k: string, init: KeyboardEventInit = {}) => {
  el.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true, ...init }))
  await flush()
}
const click = async (el: Element) => {
  ;(el as HTMLElement).click()
  await flush()
}

afterEach(() => {
  mounted.splice(0).forEach((m) => unmount(m))
  document.body.innerHTML = ""
  document.body.style.overflow = ""
  resetLocale()
})

const options = [
  { value: "bash", label: "Bash" },
  { value: "cmd", label: "Command Prompt", disabled: true },
  { value: "pwsh", label: "PowerShell" },
]

describe("Button", () => {
  it("loading ignora clique", async () => {
    let n = 0
    const host = await show(Button, { loading: true, onclick: () => n++ })
    await click(host.querySelector("button")!)
    expect(n).toBe(0)
    const host2 = await show(Button, { onclick: () => n++ })
    await click(host2.querySelector("button")!)
    expect(n).toBe(1)
  })
})

describe("Dialog", () => {
  it("abre, prende foco, ESC fecha e devolve foco; bind:open", async () => {
    const host = await show(DialogFx)
    const trg = host.querySelector<HTMLElement>("#trg")!
    trg.focus()
    await click(trg)
    const dlg = host.querySelector<HTMLElement>("[role=dialog]")!
    expect(dlg.hidden).toBe(false)
    expect(document.activeElement).toBe(host.querySelector("#first"))
    expect(host.querySelector("#outside")!.hasAttribute("inert")).toBe(true)
    const close = host.querySelector<HTMLElement>("[data-part=close]")!
    close.focus()
    await key(close, "Tab")
    expect(document.activeElement).toBe(host.querySelector("#first"))
    await key(document.activeElement!, "Escape")
    expect(dlg.hidden).toBe(true)
    expect(document.activeElement).toBe(trg)
    expect(document.body.style.overflow).toBe("")
  })

  it("rotulo de fechar por idioma e labels", async () => {
    const host = await show(DialogFx, { locale: "es-ES" })
    expect(host.querySelector("[data-part=close]")!.getAttribute("aria-label")).toBe("Cerrar")
    const host2 = await show(DialogFx, { locale: "en-US", labels: { close: "Dispensar" } })
    expect(host2.querySelector("[data-part=close]")!.getAttribute("aria-label")).toBe("Dispensar")
  })
})

describe("Select", () => {
  it("teclado, bind:value, desabilitada e FormData", async () => {
    const host = await show(SelectFx, { options })
    const trigger = host.querySelector<HTMLElement>("[role=combobox]")!
    trigger.focus()
    await key(trigger, "ArrowDown")
    await key(trigger, "ArrowDown")
    await key(trigger, "Enter")
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("PowerShell")
    expect(new FormData(host.querySelector("form")!).get("shell")).toBe("pwsh")
    await click(trigger)
    await click(host.querySelectorAll("[role=option]")[1])
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("PowerShell")
  })

  it("placeholder e vazio por idioma", async () => {
    const host = await show(SelectFx, { options: [], locale: "es-ES" })
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("Seleccione")
    expect(host.querySelector("[data-part=empty]")!.textContent).toBe("Sin opciones")
  })
})

describe("Tabs", () => {
  it("setas, Home/End, desabilitada e foco real", async () => {
    const host = await show(TabsFx, { locale: "en-US" })
    const tab = (v: string) => host.querySelector<HTMLElement>(`[data-part=tab][data-value=${v}]`)!
    const panel = (v: string) => host.querySelector<HTMLElement>(`[data-part=panel][data-value=${v}]`)!
    expect(panel("b").hidden).toBe(false)
    expect(host.querySelector("[role=tablist]")!.getAttribute("aria-label")).toBe("Tabs")
    tab("b").focus()
    await key(tab("b"), "ArrowRight")
    expect(panel("c").hidden).toBe(false)
    expect(document.activeElement).toBe(tab("c"))
    await key(tab("c"), "ArrowRight")
    expect(panel("a").hidden).toBe(false)
    await key(tab("a"), "End")
    expect(panel("c").hidden).toBe(false)
    await click(tab("x"))
    expect(panel("c").hidden).toBe(false)
  })
})

describe("TerminalTabs", () => {
  it("controlado: selecionar, fechar, nova, reordenar, renomear", async () => {
    const host = await show(TermFx)
    const tab = (id: string) => host.querySelector<HTMLElement>(`[data-part=tab][data-id="${id}"]`)!
    const titles = () => Array.from(host.querySelectorAll("[data-part=title]")).map((n) => n.textContent)
    await click(tab("2"))
    expect(tab("2").getAttribute("aria-selected")).toBe("true")
    await click(tab("2").querySelector("[data-part=close]")!)
    expect(titles()).toEqual(["bash", "zsh"])
    expect(tab("3").getAttribute("aria-selected")).toBe("true")
    await click(host.querySelector("[data-part=new]")!)
    expect(titles()).toEqual(["bash", "zsh", "novo"])
    await key(tab("3"), "ArrowRight", { altKey: true })
    expect(titles()).toEqual(["bash", "novo", "zsh"])
    await key(tab("3"), "F2")
    const input = host.querySelector<HTMLInputElement>("[data-part=rename-input]")!
    expect(document.activeElement).toBe(input)
    input.value = "build"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    await flush()
    await key(input, "Enter")
    expect(titles()).toContain("build")
  })

  it("pai ignora close: aba permanece; rotulo no idioma global", async () => {
    setLocale("en-US")
    const closed: string[] = []
    const host = await show(TermFx, { ignoreClose: true, closed })
    await click(host.querySelector("[data-part=tab][data-id='2'] [data-part=close]")!)
    expect(closed).toEqual(["2"])
    expect(host.querySelectorAll("[data-part=tab]").length).toBe(3)
    expect(host.querySelector("[data-part=new]")!.getAttribute("aria-label")).toBe("New tab")
  })
})

describe("StatusBar", () => {
  it("item interativo dispara onitemclick", async () => {
    const ids: string[] = []
    const host = await show(StatusBar, { items: [{ id: "sh", value: "pwsh", interactive: true }], onitemclick: (id: string) => ids.push(id) })
    await click(host.querySelector("[data-part=item]")!)
    await key(host.querySelector("[data-part=item]")!, "Enter")
    expect(ids).toEqual(["sh", "sh"])
  })
})
