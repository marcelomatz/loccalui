import { afterEach, describe, expect, it } from "vitest"
import { useState } from "react"
import { renderToString } from "react-dom/server"
import { Button, Dialog, Select, StatusBar, Tabs, TabsContent, TabsList, TabsTrigger, TerminalTabs } from "../src/index.ts"
import { type TerminalTab, setLocale } from "@loccal/core"
import { act } from "react"
import { cleanup, click, flush, key, render } from "./helpers.tsx"

afterEach(cleanup)

const options = [
  { value: "bash", label: "Bash" },
  { value: "cmd", label: "Command Prompt", disabled: true },
  { value: "pwsh", label: "PowerShell" },
]

describe("SSR (renderToString, sem DOM): markup correto antes de hidratar", () => {
  it("Button e StatusBar sao server components (sem hooks)", () => {
    const html = renderToString(<Button variant="outline" size="sm" loading>Salvar</Button>)
    expect(html).toContain('data-variant="outline"')
    expect(html).toContain('aria-busy="true"')
    const sb = renderToString(<StatusBar locale="en-US" items={[{ id: "a", value: 1234, align: "end" }]} />)
    expect(sb).toContain('aria-label="Status bar"')
    expect(sb).toContain("1,234")
  })

  it("Dialog fechado: content hidden, gatilho aria-expanded=false, titulo ligado", () => {
    const html = renderToString(<Dialog title="T" description="D" trigger={(p) => <button {...p}>Abrir</button>}>corpo</Dialog>)
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('role="dialog"')
    expect(html).toMatch(/<div[^>]*role="dialog"[^>]*hidden/)
    expect(html).toContain("aria-labelledby")
    expect(html).toContain('aria-label="Fechar"')
  })

  it("Dialog aberto no servidor (defaultOpen) nao tem hidden", () => {
    const html = renderToString(<Dialog defaultOpen title="T">x</Dialog>)
    expect(html).not.toMatch(/role="dialog"[^>]*hidden/)
    expect(html).toContain('aria-modal="true"')
  })

  it("Tabs com defaultValue renderiza painel ativo e papeis ARIA", () => {
    const html = renderToString(
      <Tabs defaultValue="b">
        <TabsList><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger></TabsList>
        <TabsContent value="a">PA</TabsContent><TabsContent value="b">PB</TabsContent>
      </Tabs>,
    )
    expect(html).toContain('role="tablist"')
    expect(html).toContain('aria-selected="true"')
    expect(html).toMatch(/data-value="a"[^>]*hidden/)
  })

  it("Select e TerminalTabs renderizam sem acessar window", () => {
    expect(renderToString(<Select options={options} defaultValue="pwsh" name="shell" />)).toContain("PowerShell")
    const html = renderToString(<TerminalTabs tabs={[{ id: "1", title: "bash" }]} />)
    expect(html).toContain('role="tablist"')
    expect(html).toContain("bash")
  })
})

describe("Button", () => {
  it("loading ignora onClick", async () => {
    let n = 0
    const { host, rerender } = await render(<Button loading onClick={() => n++}>Ir</Button>)
    await click(host.querySelector("button")!)
    expect(n).toBe(0)
    await rerender(<Button onClick={() => n++}>Ir</Button>)
    await click(host.querySelector("button")!)
    expect(n).toBe(1)
  })
})

describe("Dialog", () => {
  function App({ onChange }: { onChange?: (o: boolean) => void }) {
    return (
      <>
        <button id="outside">fora</button>
        <Dialog title="Titulo" description="Desc" onOpenChange={onChange} trigger={(p) => <button id="trg" {...p}>Abrir</button>} footer={<button id="save">Salvar</button>}>
          <input id="first" />
        </Dialog>
      </>
    )
  }

  it("abre, prende foco, ESC fecha e devolve foco", async () => {
    const changes: boolean[] = []
    const { host } = await render(<App onChange={(o) => changes.push(o)} />)
    const trg = host.querySelector<HTMLElement>("#trg")!
    trg.focus()
    await click(trg)
    await flush()
    const dlg = host.querySelector<HTMLElement>("[role=dialog]")!
    expect(dlg.hidden).toBe(false)
    expect(document.activeElement).toBe(host.querySelector("#first"))
    expect(host.querySelector("#outside")!.hasAttribute("inert")).toBe(true)
    expect(document.body.style.overflow).toBe("hidden")
    const close = host.querySelector<HTMLElement>("[data-part=close]")!
    close.focus()
    await key(close, "Tab")
    expect(document.activeElement).toBe(host.querySelector("#first"))
    await key(document.activeElement!, "Escape")
    await flush()
    expect(changes).toEqual([true, false])
    expect(dlg.hidden).toBe(true)
    expect(document.activeElement).toBe(trg)
    expect(document.body.style.overflow).toBe("")
  })

  it("controlado: so abre quando o pai muda open", async () => {
    function Controlled() {
      const [open, setOpen] = useState(false)
      return <Dialog open={open} onOpenChange={(o) => o === false && setOpen(false)} title="T" trigger={(p) => <button id="trg" {...p} onClick={() => setOpen(true)}>x</button>} />
    }
    const { host } = await render(<Controlled />)
    expect(host.querySelector<HTMLElement>("[role=dialog]")!.hidden).toBe(true)
    await click(host.querySelector("#trg")!)
    await flush()
    expect(host.querySelector<HTMLElement>("[role=dialog]")!.hidden).toBe(false)
    await key(document.body, "Escape")
    await flush()
    expect(host.querySelector<HTMLElement>("[role=dialog]")!.hidden).toBe(true)
  })

  it("rotulo de fechar nos 3 idiomas e por labels", async () => {
    const { host, rerender } = await render(<Dialog title="T" locale="en-US" />)
    expect(host.querySelector("[data-part=close]")!.getAttribute("aria-label")).toBe("Close")
    await rerender(<Dialog title="T" locale="es-ES" />)
    expect(host.querySelector("[data-part=close]")!.getAttribute("aria-label")).toBe("Cerrar")
    await rerender(<Dialog title="T" locale="pt-BR" labels={{ close: "Dispensar" }} />)
    expect(host.querySelector("[data-part=close]")!.getAttribute("aria-label")).toBe("Dispensar")
  })

  it("clique no backdrop fecha", async () => {
    const { host } = await render(<Dialog title="T" defaultOpen />)
    await flush()
    await click(host.querySelector("[data-part=backdrop]")!)
    await flush()
    expect(host.querySelector<HTMLElement>("[role=dialog]")!.hidden).toBe(true)
  })
})

describe("Select", () => {
  it("teclado, onValueChange, FormData e opcao desabilitada", async () => {
    const seen: string[] = []
    const { host } = await render(<form><Select options={options} name="shell" onValueChange={(v) => seen.push(v)} /></form>)
    const trigger = host.querySelector<HTMLElement>("[role=combobox]")!
    trigger.focus()
    await key(trigger, "ArrowDown")
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    await key(trigger, "ArrowDown")
    await key(trigger, "Enter")
    expect(seen).toEqual(["pwsh"])
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("PowerShell")
    expect(new FormData(host.querySelector("form")!).get("shell")).toBe("pwsh")
    await click(trigger)
    await click(host.querySelectorAll("[role=option]")[1])
    expect(seen).toEqual(["pwsh"])
  })

  it("controlado: value da prop manda; placeholder por idioma", async () => {
    const { host, rerender } = await render(<Select options={options} value="bash" />)
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("Bash")
    await click(host.querySelector("[role=combobox]")!)
    await click(host.querySelectorAll("[role=option]")[2])
    await flush()
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("Bash")
    await rerender(<Select options={options} value="pwsh" />)
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("PowerShell")
    await rerender(<Select options={[]} locale="en-US" placeholder={undefined} />)
    expect(host.querySelector("[data-part=value]")!.textContent).toBe("Select")
    await rerender(<Select options={[]} locale="en-US" />)
    expect(host.querySelector("[data-part=empty]")!.textContent).toBe("No options")
  })
})

describe("Tabs", () => {
  const ui = (props: Record<string, unknown> = {}) => (
    <Tabs defaultValue="b" {...props}>
      <TabsList><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger><TabsTrigger value="x" disabled>X</TabsTrigger><TabsTrigger value="c">C</TabsTrigger></TabsList>
      <TabsContent value="a">PA</TabsContent><TabsContent value="b">PB</TabsContent><TabsContent value="x">PX</TabsContent><TabsContent value="c">PC</TabsContent>
    </Tabs>
  )
  const tab = (h: HTMLElement, v: string) => h.querySelector<HTMLElement>(`[data-part=tab][data-value=${v}]`)!
  const panel = (h: HTMLElement, v: string) => h.querySelector<HTMLElement>(`[data-part=panel][data-value=${v}]`)!

  it("setas, Home/End, desabilitada e foco real", async () => {
    const seen: string[] = []
    const { host } = await render(ui({ onValueChange: (v: string) => seen.push(v) }))
    tab(host, "b").focus()
    await key(tab(host, "b"), "ArrowRight")
    await flush()
    expect(panel(host, "c").hidden).toBe(false)
    expect(panel(host, "b").hidden).toBe(true)
    expect(document.activeElement).toBe(tab(host, "c"))
    await key(tab(host, "c"), "ArrowRight")
    await key(tab(host, "a"), "End")
    await click(tab(host, "x"))
    expect(seen).toEqual(["c", "a", "c"])
    expect(tab(host, "c").getAttribute("aria-selected")).toBe("true")
  })

  it("controlado volta ao valor do pai; labels no tablist", async () => {
    const { host } = await render(ui({ value: "a", locale: "en-US" }))
    await click(tab(host, "c"))
    await flush()
    expect(panel(host, "a").hidden).toBe(false)
    expect(host.querySelector("[role=tablist]")!.getAttribute("aria-label")).toBe("Tabs")
  })
})

describe("TerminalTabs", () => {
  const tabs: TerminalTab[] = [{ id: "1", title: "bash" }, { id: "2", title: "pwsh" }, { id: "3", title: "zsh", status: "exited" }]
  function App() {
    const [list, setList] = useState(tabs)
    const [active, setActive] = useState("1")
    return <TerminalTabs tabs={list} activeId={active} onSelect={setActive} onClose={(id) => setList((l) => l.filter((t) => t.id !== id))} onReorder={setList} onRename={(id, title) => setList((l) => l.map((t) => (t.id === id ? { ...t, title } : t)))} onNew={() => setList((l) => [...l, { id: "n", title: "novo" }])} />
  }
  const titles = (h: HTMLElement) => Array.from(h.querySelectorAll("[data-part=title]")).map((n) => n.textContent)

  it("selecionar, fechar (vizinha), nova, reordenar por teclado", async () => {
    const { host } = await render(<App />)
    const tab = (id: string) => host.querySelector<HTMLElement>(`[data-part=tab][data-id="${id}"]`)!
    await click(tab("2"))
    expect(tab("2").getAttribute("aria-selected")).toBe("true")
    await click(tab("2").querySelector("[data-part=close]")!)
    await flush()
    expect(titles(host)).toEqual(["bash", "zsh"])
    expect(tab("3").getAttribute("aria-selected")).toBe("true")
    await click(host.querySelector("[data-part=new]")!)
    expect(titles(host)).toEqual(["bash", "zsh", "novo"])
    await key(tab("3"), "ArrowRight", { altKey: true })
    expect(titles(host)).toEqual(["bash", "novo", "zsh"])
  })

  it("renomear por F2/Enter; pai ignora close mantem a aba (controlado)", async () => {
    const { host } = await render(<App />)
    const tab = (id: string) => host.querySelector<HTMLElement>(`[data-part=tab][data-id="${id}"]`)!
    await key(tab("1"), "F2")
    await flush()
    const input = host.querySelector<HTMLInputElement>("[data-part=rename-input]")!
    expect(document.activeElement).toBe(input)
    await act(async () => {
      input.value = "build"
      input.dispatchEvent(new Event("input", { bubbles: true }))
    })
    await key(input, "Enter")
    await flush()
    expect(titles(host)[0]).toBe("build")
    const closed: string[] = []
    const r = await render(<TerminalTabs tabs={tabs} activeId="1" onClose={(id) => closed.push(id)} />)
    await click(r.host.querySelector("[data-part=tab][data-id='2'] [data-part=close]")!)
    await flush()
    expect(closed).toEqual(["2"])
    expect(titles(r.host)).toEqual(["bash", "pwsh", "zsh"])
  })

  it("rotulos acessiveis seguem o idioma global", async () => {
    setLocale("en-US")
    const { host } = await render(<TerminalTabs tabs={tabs} />)
    await flush()
    expect(host.querySelector("[data-part=new]")!.getAttribute("aria-label")).toBe("New tab")
  })
})

describe("StatusBar", () => {
  it("item interativo dispara onItemClick", async () => {
    const ids: string[] = []
    const { host } = await render(<StatusBar items={[{ id: "sh", value: "pwsh", interactive: true }]} onItemClick={(id) => ids.push(id)} />)
    await click(host.querySelector("[data-part=item]")!)
    await key(host.querySelector("[data-part=item]")!, "Enter")
    expect(ids).toEqual(["sh", "sh"])
  })
})
