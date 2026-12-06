import { afterEach, describe, expect, it } from "vitest"
import { flushSync, mount, tick, unmount } from "svelte"
import DiscFx from "./DiscFx.svelte"

const mounted: ReturnType<typeof mount>[] = []
const flush = async () => {
  flushSync()
  await tick()
  await new Promise((r) => setTimeout(r, 5))
  flushSync()
}
afterEach(() => {
  mounted.splice(0).forEach((m) => unmount(m))
  document.body.innerHTML = ""
})
describe("accordion e collapsible (Svelte)", () => {
  it("single, callback, teclado e collapsible", async () => {
    const seen: string[][] = []
    const host = document.createElement("div")
    document.body.append(host)
    mounted.push(mount(DiscFx as never, { target: host, props: { seen } }))
    await flush()
    const [a, b, c] = Array.from(host.querySelectorAll("button")) as HTMLButtonElement[]
    expect(a!.getAttribute("aria-expanded")).toBe("true")
    expect(host.querySelector("[role=region][hidden]")).toBeTruthy()
    b!.click()
    await flush()
    expect(a!.getAttribute("aria-expanded")).toBe("false")
    expect(b!.getAttribute("aria-expanded")).toBe("true")
    expect(seen).toEqual([["b"]])
    a!.focus()
    a!.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true, cancelable: true }))
    expect(document.activeElement).toBe(b)
    c!.click()
    await flush()
    expect(c!.getAttribute("aria-expanded")).toBe("true")
  })
})
