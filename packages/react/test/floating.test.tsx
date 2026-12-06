import { afterEach, describe, expect, it } from "vitest"
import { renderToString } from "react-dom/server"
import { HoverCard, Popover, Tooltip } from "../src/index.ts"
import { cleanup, click, key, render } from "./helpers.tsx"

afterEach(cleanup)
const pop = (p: Record<string, unknown> = {}) => (
  <Popover trigger={(t) => <button {...t}>Abrir</button>} {...p}>
    <input placeholder="campo" />
  </Popover>
)

describe("popover, tooltip e hover-card (React)", () => {
  it("SSR: fechado, conteudo hidden e ARIA ligada", () => {
    const html = renderToString(pop())
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('role="dialog"')
    expect(html).toMatch(/hidden=""/)
  })
  it("clique abre, foca o conteudo, Escape fecha e devolve o foco; callback", async () => {
    const seen: boolean[] = []
    const { host } = await render(pop({ onOpenChange: (o: boolean) => seen.push(o) }))
    const trigger = host.querySelector("button") as HTMLButtonElement
    trigger.focus()
    await click(trigger)
    await new Promise((r) => setTimeout(r, 0))
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(document.activeElement).toBe(host.querySelector("input"))
    await key(document.activeElement!, "Escape")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(document.activeElement).toBe(trigger)
    expect(seen).toEqual([true, false])
  })
  it("controlado: o pai decide", async () => {
    const { host, rerender } = await render(pop({ open: true }))
    expect(host.querySelector("[role=dialog]")!.hasAttribute("hidden")).toBe(false)
    await rerender(pop({ open: false }))
    expect(host.querySelector("[role=dialog]")!.hasAttribute("hidden")).toBe(true)
  })
  it("tooltip abre ao focar e liga aria-describedby", async () => {
    const { host } = await render(<Tooltip trigger={(t) => <button {...t}>Salvar</button>}>Salvar arquivo</Tooltip>)
    const trigger = host.querySelector("button") as HTMLButtonElement
    trigger.dispatchEvent(new FocusEvent("focusin", { bubbles: true }))
    await new Promise((r) => setTimeout(r, 0))
    const tip = host.querySelector("[role=tooltip]") as HTMLElement
    expect(tip.hidden).toBe(false)
    expect(trigger.getAttribute("aria-describedby")).toBe(tip.id)
  })
  it("hover-card nao tem role", () => {
    const html = renderToString(<HoverCard trigger={(t) => <a {...t}>x</a>}>y</HoverCard>)
    expect(html).not.toContain("role=")
  })
})

import { TreeView } from "../src/index.ts"
describe("tree-view (React)", () => {
  const items = [{ id: "src", label: "src", children: [{ id: "a", label: "a.ts" }] }, { id: "r", label: "README" }]
  it("SSR: ramo fechado, grupo hidden e ARIA", () => {
    const html = renderToString(<TreeView items={items} aria-label="Arquivos" />)
    expect(html).toContain('role="tree"')
    expect(html).toContain('aria-expanded="false"')
    expect(html).toContain('aria-level="1"')
  })
  it("direita abre, seta baixo foca o filho, Enter seleciona com callback", async () => {
    const seen: string[] = []
    const { host } = await render(<TreeView items={items} onSelect={(i) => seen.push(i.id)} />)
    const src = host.querySelector("[data-id=src]") as HTMLElement
    src.focus()
    await key(src, "ArrowRight")
    expect(src.getAttribute("aria-expanded")).toBe("true")
    await key(src, "ArrowDown")
    const a = host.querySelector("[data-id=a]") as HTMLElement
    expect(document.activeElement).toBe(a)
    await key(a, "Enter")
    expect(seen).toEqual(["a"])
    expect(a.getAttribute("aria-selected")).toBe("true")
  })
})

import { InputOtp, NumberField, Resizable } from "../src/index.ts"
describe("number-field, input-otp e resizable (React)", () => {
  it("number-field: seta soma o passo, controlado volta ao valor do pai", async () => {
    const seen: (number | null)[] = []
    const { host } = await render(<NumberField value={5} step={5} onValueChange={(v) => seen.push(v)} aria-label="n" />)
    const input = host.querySelector("input") as HTMLInputElement
    await key(input, "ArrowUp")
    expect(seen).toEqual([10])
    await new Promise((r) => setTimeout(r, 0))
    expect(input.value).toBe("5")
    expect(input.getAttribute("role")).toBe("spinbutton")
  })
  it("input-otp: SSR com slots e grupos; digitar completa", async () => {
    expect(renderToString(<InputOtp length={4} groups={[2, 2]} />)).toContain('data-part="separator"')
    const done: string[] = []
    const { host } = await render(<InputOtp length={4} onComplete={(v) => done.push(v)} />)
    const input = host.querySelector("input") as HTMLInputElement
    input.focus()
    input.value = "12x34"
    input.dispatchEvent(new Event("input", { bubbles: true }))
    await new Promise((r) => setTimeout(r, 0))
    expect(done).toEqual(["1234"])
    expect(host.querySelectorAll("[data-part=slot]")[0]!.textContent).toBe("1")
  })
  it("resizable: teclado no separador redistribui e notifica", async () => {
    const seen: number[][] = []
    const { host } = await render(<Resizable panels={["A", "B"]} defaultSizes={[50, 50]} onSizesChange={(s) => seen.push(s)} />)
    const handle = host.querySelector("[role=separator]") as HTMLElement
    handle.focus()
    await key(handle, "ArrowRight")
    expect(seen).toEqual([[55, 45]])
    expect(handle.getAttribute("aria-valuenow")).toBe("55")
  })
})
