import { afterEach, describe, expect, it } from "vitest"
import { AlertDialog, RadioGroup, RadioGroupItem, Sheet, Slider, ToggleGroup, ToggleGroupItem } from "../src/index.ts"
import { cleanup, click, key, render } from "./helpers.tsx"

afterEach(cleanup)

describe("radio-group e toggle-group (React)", () => {
  it("radio: ARIA, selecao, setas marcam e roving", async () => {
    const seen: string[] = []
    const { host } = await render(
      <RadioGroup defaultValue="a" onValueChange={(v) => seen.push(v)}>
        <RadioGroupItem value="a">A</RadioGroupItem>
        <RadioGroupItem value="b">B</RadioGroupItem>
        <RadioGroupItem value="c" disabled>C</RadioGroupItem>
      </RadioGroup>,
    )
    const [a, b, c] = Array.from(host.querySelectorAll("button")) as HTMLButtonElement[]
    expect(host.firstElementChild!.getAttribute("role")).toBe("radiogroup")
    expect(a!.getAttribute("aria-checked")).toBe("true")
    expect([a!.tabIndex, b!.tabIndex]).toEqual([0, -1])
    expect(c!.disabled).toBe(true)
    a!.focus()
    await key(a!, "ArrowRight")
    expect(document.activeElement).toBe(b)
    expect(b!.getAttribute("aria-checked")).toBe("true")
    expect(seen).toEqual(["b"])
    await click(b!)
    expect(seen).toEqual(["b"])
  })
  it("toggle-group single controlado e multiple", async () => {
    const { host, rerender } = await render(
      <ToggleGroup type="single" value={["x"]} onValueChange={() => {}}>
        <ToggleGroupItem value="x">X</ToggleGroupItem>
        <ToggleGroupItem value="y">Y</ToggleGroupItem>
      </ToggleGroup>,
    )
    const [x, y] = Array.from(host.querySelectorAll("button")) as HTMLButtonElement[]
    expect(x!.getAttribute("aria-pressed")).toBe("true")
    await click(y!)
    expect(y!.getAttribute("aria-pressed")).toBe("false")
    await rerender(
      <ToggleGroup type="single" value={["y"]} onValueChange={() => {}}>
        <ToggleGroupItem value="x">X</ToggleGroupItem>
        <ToggleGroupItem value="y">Y</ToggleGroupItem>
      </ToggleGroup>,
    )
    expect(y!.getAttribute("aria-pressed")).toBe("true")
  })
  it("slider e <input type=range>; sheet e alert-dialog sao variantes do dialog", async () => {
    const { host } = await render(
      <>
        <Slider min={0} max={10} defaultValue={3} />
        <Sheet title="S" side="left">x</Sheet>
        <AlertDialog title="A">y</AlertDialog>
      </>,
    )
    expect(host.querySelector("input")!.getAttribute("type")).toBe("range")
    expect(host.querySelector("[data-variant=sheet]")!.getAttribute("data-side")).toBe("left")
    const alert = host.querySelector("[role=alertdialog]")!
    expect(alert.querySelector("[data-part=close]")).toBeNull()
  })
})
