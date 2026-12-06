import { afterEach, describe, expect, it } from "vitest"
import { flushSync, mount, tick, unmount } from "svelte"
import { resetLocale } from "@loccal/core"
import Wave1Fx from "./Wave1Fx.svelte"

const mounted: ReturnType<typeof mount>[] = []
const flush = async () => {
  flushSync()
  await tick()
  await new Promise((r) => setTimeout(r, 5))
  flushSync()
}
async function show(props: Record<string, unknown> = {}) {
  const host = document.createElement("div")
  document.body.append(host)
  mounted.push(mount(Wave1Fx as never, { target: host, props }))
  await flush()
  return host
}
afterEach(() => {
  mounted.splice(0).forEach((m) => unmount(m))
  document.body.innerHTML = ""
  resetLocale()
})

describe("onda 1 (Svelte)", () => {
  it("estaticos: card, badge, progress, separator, spinner, alert", async () => {
    const h = await show()
    expect(h.querySelector('[data-slot="card-header"]')).toBeTruthy()
    expect(h.querySelector('[data-slot="badge"]')!.getAttribute("data-variant")).toBe("outline")
    const p = h.querySelector('[data-slot="progress"]')!
    expect(p.getAttribute("aria-valuenow")).toBe("30")
    expect(p.querySelector("[data-slot=progress-indicator]")!.getAttribute("style")).toContain("30%")
    expect(h.querySelector('[data-slot="separator"]')!.getAttribute("role")).toBe("none")
    expect(h.querySelector('[data-slot="spinner"]')!.getAttribute("aria-label")).toBe("Loading")
    expect(h.querySelector('[role="alert"]')).toBeTruthy()
  })
  it("input com bind:value e aria-invalid", async () => {
    const h = await show()
    const input = h.querySelector("input")!
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.value).toBe("a")
  })
  it("switch alterna e emite; checkbox indeterminado e disabled", async () => {
    const seen: boolean[] = []
    const h = await show({ seen })
    const [sw, cb, dis, tg] = Array.from(h.querySelectorAll("button"))
    sw!.click()
    await flush()
    expect(sw!.getAttribute("aria-checked")).toBe("true")
    expect(seen).toEqual([true])
    expect(cb!.getAttribute("aria-checked")).toBe("mixed")
    dis!.click()
    await flush()
    expect(dis!.disabled).toBe(true)
    tg!.click()
    await flush()
    expect(tg!.getAttribute("aria-pressed")).toBe("true")
  })
  it("avatar: imagem some ao falhar", async () => {
    const h = await show()
    const img = h.querySelector("img")!
    img.dispatchEvent(new Event("error"))
    await flush()
    expect(img.hidden).toBe(true)
  })
})
