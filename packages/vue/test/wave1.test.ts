import { afterEach, describe, expect, it } from "vitest"
import { createApp, defineComponent, h, nextTick, ref, type Component } from "vue"
import { renderToString } from "vue/server-renderer"
import { Alert, Avatar, AvatarFallback, AvatarImage, Badge, Card, CardHeader, Checkbox, Input, Progress, Separator, Spinner, Switch, Table, TableCell, TableRow, Toggle } from "../src/index.ts"
import { resetLocale } from "@loccal/core"

const apps: ReturnType<typeof createApp>[] = []
const flush = async () => {
  await nextTick()
  await new Promise((r) => setTimeout(r, 5))
  await nextTick()
}
async function mount(c: Component) {
  const host = document.createElement("div")
  document.body.append(host)
  const app = createApp(c)
  apps.push(app)
  app.mount(host)
  await flush()
  return host
}
afterEach(() => {
  apps.splice(0).forEach((a) => a.unmount())
  document.body.innerHTML = ""
  resetLocale()
})

describe("onda 1 (Vue)", () => {
  it("SSR: card, partes, badge, progress, separator, spinner", async () => {
    const html = await renderToString(createApp({ render: () => h("div", [h(Card, null, () => h(CardHeader, null, () => "x")), h(Badge, { variant: "outline" }, () => "n"), h(Progress, { value: 30 }), h(Separator), h(Spinner, { locale: "en-US" })]) }))
    expect(html).toContain('data-slot="card-header"')
    expect(html).toContain('data-variant="outline"')
    expect(html).toContain('aria-valuenow="30"')
    expect(html).toContain("width:30%")
    expect(html).toContain('role="none"')
  })
  it("alert, tabela nativa", async () => {
    const html = await renderToString(createApp({ render: () => h("div", [h(Alert, { variant: "destructive" }), h(Table, null, () => h(TableRow, null, () => h(TableCell, null, () => "1")))]) }))
    expect(html).toContain('role="alert"')
    expect(html).toContain("<td")
  })
  it("input com v-model", async () => {
    const v = ref("a")
    const host = await mount(defineComponent({ setup: () => () => h(Input, { modelValue: v.value, "onUpdate:modelValue": (x: string) => (v.value = x), invalid: true }) }))
    const input = host.querySelector("input")!
    expect(input.value).toBe("a")
    expect(input.getAttribute("aria-invalid")).toBe("true")
    input.value = "b"
    input.dispatchEvent(new Event("input"))
    await flush()
    expect(v.value).toBe("b")
  })
  it("switch e checkbox: alternam, emitem e respeitam disabled/indeterminado", async () => {
    const seen: boolean[] = []
    const host = await mount(defineComponent({ setup: () => () => h("div", [h(Switch, { "onUpdate:modelValue": (c: boolean) => seen.push(c) }), h(Checkbox, { modelValue: "indeterminate" }), h(Checkbox, { disabled: true })]) }))
    const [sw, cb, dis] = Array.from(host.querySelectorAll("button"))
    sw!.click()
    await flush()
    expect(sw!.getAttribute("aria-checked")).toBe("true")
    expect(seen).toEqual([true])
    expect(cb!.getAttribute("aria-checked")).toBe("mixed")
    dis!.click()
    await flush()
    expect(dis!.getAttribute("aria-checked")).toBe("false")
  })
  it("toggle e avatar", async () => {
    const host = await mount(defineComponent({ setup: () => () => h("div", [h(Toggle, null, () => "B"), h(Avatar, null, () => [h(AvatarImage, { src: "x.png", alt: "A" }), h(AvatarFallback, null, () => "AN")])]) }))
    const t = host.querySelector("button")!
    t.click()
    await flush()
    expect(t.getAttribute("aria-pressed")).toBe("true")
    const img = host.querySelector("img")!
    img.dispatchEvent(new Event("error"))
    await flush()
    expect(img.hidden).toBe(true)
  })
})
