import { afterEach, describe, expect, it } from "vitest"
import { renderToString } from "react-dom/server"
import { Alert, AlertTitle, Avatar, AvatarFallback, AvatarImage, Badge, Card, CardHeader, CardTitle, Checkbox, Input, Kbd, Label, Progress, Separator, Spinner, Switch, Table, TableBody, TableCell, TableRow, Textarea, Toggle } from "../src/index.ts"
import { cleanup, click, render } from "./helpers.tsx"

afterEach(cleanup)

describe("onda 1 (React): SSR sem hooks nos estaticos", () => {
  it("badge, card e partes", () => {
    const html = renderToString(
      <Card>
        <CardHeader>
          <CardTitle>T</CardTitle>
        </CardHeader>
        <Badge variant="outline">x</Badge>
      </Card>,
    )
    expect(html).toContain('data-slot="card"')
    expect(html).toContain('data-slot="card-header"')
    expect(html).toContain('data-slot="card-title"')
    expect(html).toContain('data-variant="outline"')
  })
  it("separator decorativo, spinner com label no idioma, kbd, label", () => {
    expect(renderToString(<Separator />)).toContain('role="none"')
    expect(renderToString(<Separator decorative={false} orientation="vertical" />)).toContain('aria-orientation="vertical"')
    expect(renderToString(<Spinner locale="en-US" />)).toContain('aria-label="Loading"')
    expect(renderToString(<Kbd>Ctrl</Kbd>)).toContain("<kbd")
    expect(renderToString(<Label htmlFor="a">N</Label>)).toContain('for="a"')
  })
  it("progress: ARIA e largura do indicador", () => {
    const html = renderToString(<Progress value={30} />)
    expect(html).toContain('role="progressbar"')
    expect(html).toContain('aria-valuenow="30"')
    expect(html).toContain("width:30%")
    expect(renderToString(<Progress />)).toContain('data-state="indeterminate"')
  })
  it("alert e tabela usam elementos nativos", () => {
    expect(renderToString(<Alert variant="destructive"><AlertTitle>E</AlertTitle></Alert>)).toContain('role="alert"')
    const t = renderToString(<Table><TableBody><TableRow><TableCell>1</TableCell></TableRow></TableBody></Table>)
    expect(t).toContain("<table")
    expect(t).toContain("<td")
  })
})

describe("onda 1 (React): formularios", () => {
  it("input e textarea nativos com aria-invalid", async () => {
    const { host } = await render(<><Input invalid placeholder="n" /><Textarea /></>)
    expect(host.querySelector("input")!.getAttribute("aria-invalid")).toBe("true")
    expect(host.querySelector("textarea")!.getAttribute("data-slot")).toBe("textarea")
  })
  it("switch nao controlado alterna e chama onCheckedChange", async () => {
    const seen: boolean[] = []
    const { host } = await render(<Switch onCheckedChange={(c) => seen.push(c)} name="x" />)
    const btn = host.querySelector("button")!
    expect(btn.getAttribute("aria-checked")).toBe("false")
    await click(btn)
    expect(btn.getAttribute("aria-checked")).toBe("true")
    expect(seen).toEqual([true])
    expect((host.querySelector("input[name=x]") as HTMLInputElement).checked).toBe(true)
  })
  it("checkbox controlado, indeterminado e disabled", async () => {
    const { host, rerender } = await render(<Checkbox checked="indeterminate" onCheckedChange={() => {}} />)
    const btn = host.querySelector("button")!
    expect(btn.getAttribute("aria-checked")).toBe("mixed")
    await click(btn)
    expect(btn.getAttribute("aria-checked")).toBe("mixed")
    await rerender(<Checkbox checked onCheckedChange={() => {}} />)
    expect(btn.getAttribute("aria-checked")).toBe("true")
    expect(btn.querySelector("svg")).toBeTruthy()
    await rerender(<Checkbox disabled />)
    expect(btn.disabled).toBe(true)
  })
  it("toggle alterna aria-pressed", async () => {
    const { host } = await render(<Toggle variant="outline">B</Toggle>)
    const btn = host.querySelector("button")!
    await click(btn)
    expect(btn.getAttribute("aria-pressed")).toBe("true")
    expect(btn.getAttribute("data-state")).toBe("on")
  })
  it("avatar: a imagem some quando falha", async () => {
    const { host } = await render(<Avatar><AvatarImage src="x.png" alt="Ana" /><AvatarFallback>AN</AvatarFallback></Avatar>)
    const img = host.querySelector("img")!
    expect(img.hidden).toBe(false)
    const { act } = await import("react")
    await act(async () => void img.dispatchEvent(new Event("error")))
    expect(host.querySelector("img")!.hidden).toBe(true)
  })
})
