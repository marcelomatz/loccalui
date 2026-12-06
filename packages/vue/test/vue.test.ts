import { afterEach, describe, expect, it } from "vitest"
import { createApp, defineComponent, h, nextTick, ref, type Component } from "vue"
import { renderToString } from "vue/server-renderer"
import { type TerminalTab, resetLocale, setLocale } from "@loccal/core"
import { Button, Dialog, Select, StatusBar, Tabs, TabsContent, TabsList, TabsTrigger, TerminalTabs } from "../src/index.ts"

const apps: ReturnType<typeof createApp>[] = []
async function mount(c: Component) {
  const host = document.createElement("div")
  document.body.append(host)
  const app = createApp(c)
  apps.push(app)
  app.mount(host)
  await flush()
  return host
}
const flush = async () => {
  await nextTick()
  await new Promise((r) => setTimeout(r, 5))
  await nextTick()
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
  apps.splice(0).forEach((a) => a.unmount())
  document.body.innerHTML = ""
  document.body.style.overflow = ""
  resetLocale()
})

const options = [
  { value: "bash", label: "Bash" },
  { value: "cmd", label: "Command Prompt", disabled: true },
  { value: "pwsh", label: "PowerShell" },
]

describe("SSR (vue/server-renderer)", () => {
  it("renderiza markup ARIA correto sem DOM", async () => {
    const html = await renderToString(
      createApp({
        render: () => [
          h(Button, { variant: "outline", loading: true }, () => "Salvar"),
          h(Dialog, { title: "T", description: "D" }, { trigger: (p: Record<string, unknown>) => h("button", p, "Abrir"), default: () => "corpo" }),
          h(Tabs, { defaultValue: "b" }, () => [h(TabsList, null, () => [h(TabsTrigger, { value: "a" }, () => "A"), h(TabsTrigger, { value: "b" }, () => "B")]), h(TabsContent, { value: "b" }, () => "PB")]),
          h(Select, { options, defaultValue: "pwsh" }),
          h(TerminalTabs, { tabs: [{ id: "1", title: "bash" }] }),
          h(StatusBar, { items: [{ id: "a", value: 1234, align: "end" }], locale: "en-US" }),
        ],
      }),
    )
    expect(html).toContain('data-variant="outline"')
    expect(html).toContain('aria-busy="true"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toMatch(/role="dialog"[^>]*hidden/)
    expect(html).toContain('role="tablist"')
    expect(html).toContain("PowerShell")
    expect(html).toContain('aria-label="Status bar"')
  })
})

describe("Button", () => {
  it("loading ignora clique", async () => {
    let n = 0
    const loading = ref(true)
    const host = await mount(() => h(Button, { loading: loading.value, onClick: () => n++ }, () => "Ir"))
    await click(host.querySelector("button")!)
    expect(n).toBe(0)
    loading.value = false
    await flush()
    await click(host.querySelector("button")!)
    expect(n).toBe(1)
  })
})

describe("Dialog", () => {
  it("abre, prende foco, ESC fecha e devolve foco; v-model:open", async () => {
    const open = ref(false)
    const host = await mount(() =>
      h("div", [
        h("button", { id: "outside" }, "fora"),
        h(Dialog, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v), title: "Titulo", description: "Desc" }, {
          trigger: (p: Record<string, unknown>) => h("button", { id: "trg", ...p }, "Abrir"),
          default: () => h("input", { id: "first" }),
        }),
      ]),
    )
    const trg = host.querySelector<HTMLElement>("#trg")!
    trg.focus()
    await click(trg)
    expect(open.value).toBe(true)
    const dlg = host.querySelector<HTMLElement>("[role=dialog]")!
    expect(dlg.hidden).toBe(false)
    expect(document.activeElement).toBe(host.querySelector("#first"))
    expect(host.querySelector("#outside")!.hasAttribute("inert")).toBe(true)
    const close = host.querySelector<HTMLElement>("[data-part=close]")!
    close.focus()
    await key(close, "Tab")
    expect(document.activeElement).toBe(host.querySelector("#first"))
    await key(document.activeElement!, "Escape")
    expect(open.value).toBe(false)
    expect(dlg.hidden).toBe(true)
    expect(document.activeElement).toBe(trg)
    expect(document.body.style.overflow).toBe("")
  })

  it("rotulo de fechar por idioma e labels", async () => {
    const locale = ref<"en-US" | "es-ES" | "pt-BR">("en-US")
    const labels = ref<Record<string, string> | undefined>()
    const host = await mount(() => h(Dialog, { title: "T", locale: locale.value, labels: labels.value }))
    const label = () => host.querySelector("[data-part=close]")!.getAttribute("aria-label")
    expect(label()).toBe("Close")
    locale.value = "es-ES"
    await flush()
    expect(label()).toBe("Cerrar")
    labels.value = { close: "Dispensar" }
    await flush()
    expect(label()).toBe("Dispensar")
  })
})

describe("Select", () => {
  it("teclado, v-model, desabilitada e hidden input", async () => {
    const v = ref<string | undefined>()
    const host = await mount(() => h("form", [h(Select, { options, name: "shell", modelValue: v.value, "onUpdate:modelValue": (x: string) => (v.value = x) })]))
    const trigger = host.querySelector<HTMLElement>("[role=combobox]")!
    trigger.focus()
    await key(trigger, "ArrowDown")
    await key(trigger, "ArrowDown")
    await key(trigger, "Enter")
    expect(v.value).toBe("pwsh")
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("PowerShell")
    expect(new FormData(host.querySelector("form")!).get("shell")).toBe("pwsh")
    await click(trigger)
    await click(host.querySelectorAll("[role=option]")[1])
    expect(v.value).toBe("pwsh")
  })

  it("placeholder e vazio por idioma", async () => {
    const host = await mount(() => h(Select, { options: [], locale: "es-ES" }))
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("Seleccione")
    expect(host.querySelector("[data-part=empty]")!.textContent).toBe("Sin opciones")
  })
})

describe("Tabs", () => {
  it("setas, Home/End, desabilitada, foco e v-model", async () => {
    const v = ref("b")
    const host = await mount(() =>
      h(Tabs, { modelValue: v.value, "onUpdate:modelValue": (x: string) => (v.value = x), locale: "en-US" }, () => [
        h(TabsList, null, () => [h(TabsTrigger, { value: "a" }, () => "A"), h(TabsTrigger, { value: "b" }, () => "B"), h(TabsTrigger, { value: "x", disabled: true }, () => "X"), h(TabsTrigger, { value: "c" }, () => "C")]),
        ...["a", "b", "x", "c"].map((p) => h(TabsContent, { value: p }, () => "P" + p)),
      ]),
    )
    const tab = (x: string) => host.querySelector<HTMLElement>(`[data-part=tab][data-value=${x}]`)!
    const panel = (x: string) => host.querySelector<HTMLElement>(`[data-part=panel][data-value=${x}]`)!
    expect(panel("b").hidden).toBe(false)
    expect(host.querySelector("[role=tablist]")!.getAttribute("aria-label")).toBe("Tabs")
    tab("b").focus()
    await key(tab("b"), "ArrowRight")
    expect(v.value).toBe("c")
    expect(panel("c").hidden).toBe(false)
    expect(document.activeElement).toBe(tab("c"))
    await key(tab("c"), "ArrowRight")
    expect(v.value).toBe("a")
    await key(tab("a"), "End")
    expect(v.value).toBe("c")
    await click(tab("x"))
    expect(v.value).toBe("c")
  })
})

describe("TerminalTabs", () => {
  const tabs: TerminalTab[] = [{ id: "1", title: "bash" }, { id: "2", title: "pwsh" }, { id: "3", title: "zsh", status: "exited" }]
  it("controlado: selecionar, fechar, nova, reordenar, renomear", async () => {
    const list = ref(tabs)
    const active = ref("1")
    const host = await mount(() =>
      h(TerminalTabs, {
        tabs: list.value,
        activeId: active.value,
        onSelect: (id: string) => (active.value = id),
        onClose: (id: string) => (list.value = list.value.filter((t) => t.id !== id)),
        onReorder: (t: typeof tabs) => (list.value = t),
        onRename: ({ id, title }: { id: string; title: string }) => (list.value = list.value.map((t) => (t.id === id ? { ...t, title } : t))),
        onNew: () => (list.value = [...list.value, { id: "n", title: "novo" }]),
      }),
    )
    const tab = (id: string) => host.querySelector<HTMLElement>(`[data-part=tab][data-id="${id}"]`)!
    const titles = () => Array.from(host.querySelectorAll("[data-part=title]")).map((n) => n.textContent)
    await click(tab("2"))
    expect(active.value).toBe("2")
    await click(tab("2").querySelector("[data-part=close]")!)
    expect(titles()).toEqual(["bash", "zsh"])
    expect(active.value).toBe("3")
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
    const host = await mount(() => h(TerminalTabs, { tabs, activeId: "1", onClose: (id: string) => closed.push(id) }))
    await click(host.querySelector("[data-part=tab][data-id='2'] [data-part=close]")!)
    expect(closed).toEqual(["2"])
    expect(host.querySelectorAll("[data-part=tab]").length).toBe(3)
    expect(host.querySelector("[data-part=new]")!.getAttribute("aria-label")).toBe("New tab")
  })
})

describe("StatusBar", () => {
  it("item interativo emite item-click", async () => {
    const ids: string[] = []
    const host = await mount(() => h(StatusBar, { items: [{ id: "sh", value: "pwsh", interactive: true }], onItemClick: (id: string) => ids.push(id) }))
    await click(host.querySelector("[data-part=item]")!)
    await key(host.querySelector("[data-part=item]")!, "Enter")
    expect(ids).toEqual(["sh", "sh"])
  })
})

void defineComponent
