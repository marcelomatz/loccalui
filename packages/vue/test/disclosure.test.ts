import { afterEach, describe, expect, it } from "vitest"
import { createApp, defineComponent, h, nextTick, ref } from "vue"
import { renderToString } from "vue/server-renderer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, Collapsible, CollapsibleContent, CollapsibleTrigger } from "../src/index.ts"

const apps: ReturnType<typeof createApp>[] = []
const flush = async () => {
  await nextTick()
  await new Promise((r) => setTimeout(r, 5))
  await nextTick()
}
const tree = (p: Record<string, unknown> = {}) =>
  h(Accordion, p, () => [
    h(AccordionItem, { value: "a" }, () => [h(AccordionTrigger, null, () => "A"), h(AccordionContent, null, () => "ca")]),
    h(AccordionItem, { value: "b" }, () => [h(AccordionTrigger, null, () => "B"), h(AccordionContent, null, () => "cb")]),
  ])
afterEach(() => {
  apps.splice(0).forEach((a) => a.unmount())
  document.body.innerHTML = ""
})
async function mount(render: () => ReturnType<typeof h>) {
  const host = document.createElement("div")
  document.body.append(host)
  const app = createApp(defineComponent({ setup: () => render }))
  apps.push(app)
  app.mount(host)
  await flush()
  return host
}

describe("accordion e collapsible (Vue)", () => {
  it("SSR com defaultValue", async () => {
    const html = await renderToString(createApp({ render: () => tree({ defaultValue: ["a"] }) }))
    expect(html).toContain('aria-expanded="true"')
    expect(html).toContain('role="region"')
  })
  it("single: abrir B fecha A; v-model emite; teclado", async () => {
    const seen: string[][] = []
    const host = await mount(() => tree({ type: "single", defaultValue: ["a"], "onUpdate:modelValue": (v: string[]) => seen.push(v) }))
    const [a, b] = Array.from(host.querySelectorAll("button")) as HTMLButtonElement[]
    b!.click()
    await flush()
    expect(a!.getAttribute("aria-expanded")).toBe("false")
    expect(b!.getAttribute("aria-expanded")).toBe("true")
    expect(seen).toEqual([["b"]])
    a!.focus()
    a!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }))
    expect(document.activeElement).toBe(b)
  })
  it("collapsible alterna", async () => {
    const open = ref(false)
    const host = await mount(() => h(Collapsible, { open: open.value, "onUpdate:open": (v: boolean) => (open.value = v) }, () => [h(CollapsibleTrigger, null, () => "T"), h(CollapsibleContent, null, () => "x")]))
    host.querySelector("button")!.click()
    await flush()
    expect(open.value).toBe(true)
    expect(host.querySelector("[data-slot=collapsible-content]")!.hasAttribute("hidden")).toBe(false)
  })
})
