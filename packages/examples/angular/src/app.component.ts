import { Component, signal } from "@angular/core"
import { LOCCAL_COMPONENTS, type LoccalSelectOption, type LoccalTerminalTab } from "@loccal/angular"
import { setLocale } from "@loccal/core"
import { initialTabs, shells, statusItems } from "../../demo-data.ts"

@Component({
  selector: "app-root",
  imports: [...LOCCAL_COMPONENTS],
  template: `
    <h1>Loccal UI com Angular</h1>
    <div class="demo-row locale">
      <button (click)="locale('pt-BR')">PT</button><button (click)="locale('en-US')">EN</button><button (click)="locale('es-ES')">ES</button>
    </div>

    <h2>Button</h2>
    <div class="demo-row">
      <loccal-button>Padrao</loccal-button>
      <loccal-button variant="outline">Outline</loccal-button>
      <loccal-button variant="destructive" size="sm">Excluir</loccal-button>
      <loccal-button [loading]="true">Salvando</loccal-button>
    </div>

    <h2>Dialog</h2>
    <loccal-dialog [open]="open()" (openChange)="open.set($event)">
      <loccal-button data-part="trigger" variant="outline">Abrir dialogo</loccal-button>
      <div data-part="content">
        <h2 data-part="title">Titulo do dialogo</h2>
        <p data-part="description">Foco preso, ESC fecha.</p>
        <input placeholder="Primeiro campo" />
        <button data-part="close"></button>
      </div>
    </loccal-dialog>

    <h2>Select</h2>
    <loccal-select placeholder="Shell" [options]="shells" [value]="shell()" (valueChange)="shell.set($event)" />

    <h2>Tabs</h2>
    <loccal-tabs value="a">
      <div data-part="list">
        <button data-part="tab" data-value="a">Geral</button>
        <button data-part="tab" data-value="b">Aparencia</button>
        <button data-part="tab" data-value="c" disabled>Avancado</button>
      </div>
      <div data-part="panel" data-value="a">Painel geral</div>
      <div data-part="panel" data-value="b">Painel de aparencia</div>
      <div data-part="panel" data-value="c">Painel avancado</div>
    </loccal-tabs>

    <h2>TerminalTabs + StatusBar</h2>
    <div class="demo-frame">
      <loccal-terminal-tabs
        [tabs]="tabs()"
        [activeId]="active()"
        (activeIdChange)="active.set($event)"
        (closeTab)="close($event)"
        (newTab)="add()"
      />
      <loccal-status-bar [items]="status" />
    </div>
  `,
})
export class AppComponent {
  readonly shells: LoccalSelectOption[] = shells
  readonly status = statusItems
  readonly open = signal(false)
  readonly shell = signal<string | undefined>(undefined)
  readonly tabs = signal<LoccalTerminalTab[]>(initialTabs)
  readonly active = signal("1")

  locale(l: "pt-BR" | "en-US" | "es-ES"): void {
    setLocale(l)
  }
  close(id: string): void {
    this.tabs.update((t) => t.filter((x) => x.id !== id))
  }
  add(): void {
    this.tabs.update((t) => [...t, { id: String(Date.now()), title: "novo" }])
  }
}
