import "@angular/compiler"
import { Component, provideZonelessChangeDetection } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing"
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import { resetLocale } from "@loccal/core"
import { LOCCAL_ALL_COMPONENTS } from "../src/index.ts"

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting(), { teardown: { destroyAfterEach: true } })
})
afterEach(() => {
  TestBed.resetTestingModule()
  resetLocale()
})
const tick = () => new Promise<void>((r) => setTimeout(r, 0))

@Component({
  standalone: true,
  imports: [...LOCCAL_ALL_COMPONENTS],
  template: `
    <loccal-card><loccal-card-header>x</loccal-card-header></loccal-card>
    <loccal-badge variant="outline">n</loccal-badge>
    <loccal-progress [value]="30" />
    <loccal-separator [decorative]="false" orientation="vertical" />
    <loccal-spinner locale="en-US" />
    <loccal-input name="n" [invalid]="true" [value]="'a'" (valueChange)="text = $event" />
    <loccal-switch (checkedChange)="seen.push($event)" />
    <loccal-checkbox checked="indeterminate" />
    <loccal-toggle variant="outline">B</loccal-toggle>
    <loccal-table><loccal-table-row><loccal-table-cell>1</loccal-table-cell></loccal-table-row></loccal-table>
  `,
})
class Host {
  text = ""
  seen: boolean[] = []
}

describe("onda 1 (Angular)", () => {
  it("renderiza os custom elements com os mesmos atributos dos outros alvos", async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] })
    const f = TestBed.createComponent(Host)
    document.body.append(f.nativeElement)
    f.detectChanges()
    await tick()
    await tick()
    const el = f.nativeElement as HTMLElement
    expect(el.querySelector("loccal-card-header")!.getAttribute("data-slot")).toBe("card-header")
    expect(el.querySelector("loccal-badge")!.getAttribute("data-variant")).toBe("outline")
    expect(el.querySelector("loccal-progress")!.getAttribute("aria-valuenow")).toBe("30")
    expect(el.querySelector("loccal-separator")!.getAttribute("role")).toBe("separator")
    expect(el.querySelector("loccal-spinner")!.getAttribute("aria-label")).toBe("Loading")
    expect(el.querySelector("loccal-table-cell")!.getAttribute("role")).toBe("cell")
    const input = el.querySelector("loccal-input input") as HTMLInputElement
    expect(input.getAttribute("aria-invalid")).toBe("true")
    expect(input.name).toBe("n")
    const sw = el.querySelector("loccal-switch button") as HTMLButtonElement
    sw.click()
    await tick()
    expect(f.componentInstance.seen).toEqual([true])
    expect(el.querySelector("loccal-checkbox button")!.getAttribute("aria-checked")).toBe("mixed")
    ;(el.querySelector("loccal-toggle button") as HTMLButtonElement).click()
    expect(el.querySelector("loccal-toggle button")!.getAttribute("aria-pressed")).toBe("true")
  })
})
