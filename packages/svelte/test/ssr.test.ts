// @vitest-environment node
import { describe, expect, it } from "vitest"
import { render } from "svelte/server"
import { Button, StatusBar } from "../src/index.ts"
import DialogFx from "./DialogFx.svelte"
import SelectFx from "./SelectFx.svelte"
import TabsFx from "./TabsFx.svelte"
import TermFx from "./TermFx.svelte"

const options = [{ value: "bash", label: "Bash" }, { value: "pwsh", label: "PowerShell" }]

describe("SSR (svelte/server)", () => {
  it("renderiza markup ARIA correto sem DOM", () => {
    const dialog = render(DialogFx, { props: { locale: "en-US" } }).body
    expect(dialog).toContain('aria-expanded="false"')
    expect(dialog).toMatch(/role="dialog"[^>]*hidden/)
    expect(dialog).toContain('aria-label="Close"')
    const tabs = render(TabsFx, { props: {} }).body
    expect(tabs).toContain('role="tablist"')
    expect(tabs).toContain('aria-selected="true"')
    expect(render(SelectFx, { props: { options, value: "pwsh" } }).body).toContain("PowerShell")
    const sb = render(StatusBar, { props: { items: [{ id: "a", value: 1234, align: "end" }], locale: "en-US" } }).body
    expect(sb).toContain('aria-label="Status bar"')
    expect(sb).toContain("1,234")
    expect(render(TermFx, { props: {} }).body).toContain("bash")
    expect(render(Button, { props: { variant: "outline", loading: true } }).body).toContain('aria-busy="true"')
  })
})

