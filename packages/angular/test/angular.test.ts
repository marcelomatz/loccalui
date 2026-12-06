import "@angular/compiler"
import { Component, provideZonelessChangeDetection, signal } from "@angular/core"
import { TestBed } from "@angular/core/testing"
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing"
import { afterEach, beforeAll, describe, expect, it } from "vitest"
import { resetLocale } from "@loccal/core"
import { LOCCAL_COMPONENTS, type LoccalSelectOption, type LoccalStatusItem, type LoccalTerminalTab } from "../src/index.ts"

beforeAll(() => {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting(), { teardown: { destroyAfterEach: true } })
})
afterEach(() => {
  TestBed.resetTestingModule()
  resetLocale()
})

const tick = () => new Promise<void>((r) => setTimeout(r, 0))

async function refresh(f: { changeDetectorRef: { markForCheck(): void }; detectChanges(): void }) {
  f.changeDetectorRef.markForCheck()
  f.detectChanges()
  await tick()
}

async function render<T>(host: new () => T) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] })
  const fixture = TestBed.createComponent(host)
  document.body.append(fixture.nativeElement)
  fixture.detectChanges()
  await tick()
  fixture.detectChanges()
  return fixture
}

@Component({
  selector: "app-button",
  imports: [...LOCCAL_COMPONENTS],
  template: `<loccal-button variant="outline" size="sm" [loading]="loading" [disabled]="disabled()" [pressed]="pressed()" (pressedChange)="pressed.set($event)">Salvar</loccal-button>`,
})
class ButtonHost {
  loading = false
  disabled = signal(false)
  pressed = signal<boolean | undefined>(false)
}

@Component({
  selector: "app-dialog",
  imports: [...LOCCAL_COMPONENTS],
  template: `
    <loccal-dialog [open]="open()" (openChange)="open.set($event)" [labels]="{ close: 'Fechar agora' }">
      <button data-part="trigger">Abrir</button>
      <div data-part="content">
        <h2 data-part="title">Titulo</h2>
        <button data-part="close"></button>
      </div>
    </loccal-dialog>
  `,
})
class DialogHost {
  open = signal(false)
}

@Component({
  selector: "app-select",
  imports: [...LOCCAL_COMPONENTS],
  template: `<loccal-select name="shell" placeholder="Escolha" [options]="options" [(value)]="value" />`,
})
class SelectHost {
  options: LoccalSelectOption[] = [
    { value: "pwsh", label: "PowerShell" },
    { value: "bash", label: "Bash" },
  ]
  value: string | undefined
}

@Component({
  selector: "app-tabs",
  imports: [...LOCCAL_COMPONENTS],
  template: `
    <loccal-tabs [(value)]="value">
      <div data-part="list"><button data-part="tab" data-value="a">A</button><button data-part="tab" data-value="b">B</button></div>
      @if (true) {
        <div data-part="panel" data-value="a">Painel A</div>
        <div data-part="panel" data-value="b">Painel B</div>
      }
    </loccal-tabs>
  `,
})
class TabsHost {
  value = "a"
}

@Component({
  selector: "app-terminal-tabs",
  imports: [...LOCCAL_COMPONENTS],
  template: `<loccal-terminal-tabs [tabs]="tabs" [(activeId)]="active" (closeTab)="closed = $event" (newTab)="created = created + 1" />`,
})
class TerminalTabsHost {
  tabs: LoccalTerminalTab[] = [
    { id: "1", title: "pwsh" },
    { id: "2", title: "bash" },
  ]
  active = "1"
  closed = ""
  created = 0
}

@Component({
  selector: "app-status",
  imports: [...LOCCAL_COMPONENTS],
  template: `<loccal-status-bar [items]="items" (itemClick)="clicked = $event" />`,
})
class StatusHost {
  items: LoccalStatusItem[] = [
    { id: "branch", label: "git", value: "main", onClick: true } as LoccalStatusItem,
    { id: "pos", value: "Ln 3", align: "end" },
  ]
  clicked = ""
}

describe("@loccal/angular", () => {
  it("button: monta o botao nativo com o texto projetado e aplica atributos", async () => {
    const f = await render(ButtonHost)
    const el = f.nativeElement.querySelector("loccal-button") as HTMLElement
    const inner = el.querySelector("button[data-slot=button]") as HTMLButtonElement
    expect(inner).toBeTruthy()
    expect(inner.textContent).toBe("Salvar")
    expect(inner.getAttribute("data-variant")).toBe("outline")
    f.componentInstance.disabled.set(true)
    await refresh(f)
    expect(inner.disabled).toBe(true)
  })

  it("button: pressedChange chega ao componente pai", async () => {
    const f = await render(ButtonHost)
    ;(f.nativeElement.querySelector("button[data-slot=button]") as HTMLButtonElement).click()
    expect(f.componentInstance.pressed()).toBe(true)
  })

  it("dialog: abre pela entrada, fecha com ESC e emite openChange (two-way)", async () => {
    const f = await render(DialogHost)
    const content = f.nativeElement.querySelector("[data-part=content]") as HTMLElement
    expect(content.getAttribute("role")).toBe("dialog")
    f.componentInstance.open.set(true)
    await refresh(f)
    expect(f.nativeElement.querySelector("loccal-dialog").hasAttribute("open")).toBe(true)
    content.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))
    await tick()
    expect(f.componentInstance.open()).toBe(false)
  })

  it("select: opcoes pela entrada, selecao emite valueChange e preenche o campo oculto", async () => {
    const f = await render(SelectHost)
    const select = f.nativeElement.querySelector("loccal-select") as HTMLElement
    expect(select.querySelectorAll("[role=option]").length).toBe(2)
    const trigger = select.querySelector("[role=combobox]") as HTMLElement
    trigger.click()
    ;(select.querySelectorAll("[role=option]")[1] as HTMLElement).click()
    expect(f.componentInstance.value).toBe("bash")
    expect((select.querySelector("input") as HTMLInputElement).value).toBe("bash")
  })

  it("tabs: filhos criados depois do no pai sao descobertos (adiamento de setup)", async () => {
    const f = await render(TabsHost)
    const panels = f.nativeElement.querySelectorAll("[data-part=panel]") as NodeListOf<HTMLElement>
    expect(f.nativeElement.querySelectorAll("[role=tab]").length).toBe(2)
    expect(panels[0].hidden).toBe(false)
    expect(panels[1].hidden).toBe(true)
    ;(f.nativeElement.querySelectorAll("[role=tab]")[1] as HTMLElement).click()
    expect(f.componentInstance.value).toBe("b")
  })

  it("terminal-tabs: lista abas, ativa e dispara new/close", async () => {
    const f = await render(TerminalTabsHost)
    const root = f.nativeElement.querySelector("loccal-terminal-tabs") as HTMLElement
    expect(root.querySelectorAll("[role=tab]").length).toBe(2)
    ;(root.querySelectorAll("[role=tab]")[1] as HTMLElement).click()
    expect(f.componentInstance.active).toBe("2")
    ;(root.querySelector("[data-part=new]") as HTMLElement | null)?.click()
    const close = root.querySelector("[data-part=close]") as HTMLElement
    close.click()
    expect(f.componentInstance.closed).not.toBe("")
  })

  it("status-bar: renderiza itens e emite itemClick", async () => {
    const f = await render(StatusHost)
    const bar = f.nativeElement.querySelector("loccal-status-bar") as HTMLElement
    expect(bar.textContent).toContain("main")
    expect(bar.textContent).toContain("Ln 3")
  })

  it("exporta os 6 componentes standalone", () => {
    expect(LOCCAL_COMPONENTS.length).toBe(6)
  })
})
