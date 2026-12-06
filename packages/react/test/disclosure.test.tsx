import { afterEach, describe, expect, it } from "vitest"
import { renderToString } from "react-dom/server"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Collapsible, CollapsibleContent, CollapsibleTrigger } from "../src/index.ts"
import { cleanup, click, key, render } from "./helpers.tsx"

afterEach(cleanup)
const tree = (p: Record<string, unknown> = {}) => (
  <Accordion {...p}>
    <AccordionItem value="a"><AccordionTrigger>A</AccordionTrigger><AccordionContent>ca</AccordionContent></AccordionItem>
    <AccordionItem value="b"><AccordionTrigger>B</AccordionTrigger><AccordionContent>cb</AccordionContent></AccordionItem>
  </Accordion>
)

describe("accordion e collapsible (React)", () => {
  it("SSR: item aberto por defaultValue, demais hidden, ARIA ligada", () => {
    const html = renderToString(tree({ defaultValue: ["a"] }))
    expect(html).toContain('aria-expanded="true"')
    expect(html).toContain('role="region"')
    expect(html).toMatch(/hidden=""/)
  })
  it("single sem collapsible: abrir B fecha A; B nao fecha; callback", async () => {
    const seen: string[][] = []
    const { host } = await render(tree({ type: "single", defaultValue: ["a"], onValueChange: (v: string[]) => seen.push(v) }))
    const [a, b] = Array.from(host.querySelectorAll("button"))
    await click(b!)
    expect(a!.getAttribute("aria-expanded")).toBe("false")
    expect(b!.getAttribute("aria-expanded")).toBe("true")
    await click(b!)
    expect(b!.getAttribute("aria-expanded")).toBe("true")
    expect(seen).toEqual([["b"]])
  })
  it("teclado entre gatilhos e controlado", async () => {
    const { host, rerender } = await render(tree({ value: ["a"] }))
    const [a, b] = Array.from(host.querySelectorAll("button")) as HTMLButtonElement[]
    a!.focus()
    await key(a!, "ArrowDown")
    expect(document.activeElement).toBe(b)
    await click(b!)
    expect(b!.getAttribute("aria-expanded")).toBe("false")
    await rerender(tree({ value: ["a", "b"] }))
    expect(b!.getAttribute("aria-expanded")).toBe("true")
  })
  it("collapsible alterna e chama onOpenChange", async () => {
    const seen: boolean[] = []
    const { host } = await render(<Collapsible onOpenChange={(o) => seen.push(o)}><CollapsibleTrigger>T</CollapsibleTrigger><CollapsibleContent>x</CollapsibleContent></Collapsible>)
    const btn = host.querySelector("button")!
    expect(host.querySelector("[data-slot=collapsible-content]")!.hasAttribute("hidden")).toBe(true)
    await click(btn)
    expect(host.querySelector("[data-slot=collapsible-content]")!.hasAttribute("hidden")).toBe(false)
    expect(seen).toEqual([true])
  })
})
