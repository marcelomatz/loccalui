import { Component, signal } from "@angular/core"
import { LoccalTerminalTabsComponent, type LoccalTerminalTab } from "@loccal/angular"

@Component({
  selector: "app-terminal-tabs-demo",
  imports: [LoccalTerminalTabsComponent],
  template: `<loccal-terminal-tabs [tabs]="tabs()" [activeId]="active()" (activeIdChange)="active.set($event)" (closeTab)="close($event)" />`,
})
export class TerminalTabsDemo {
  readonly tabs = signal<LoccalTerminalTab[]>([
    { id: "1", title: "pwsh" },
    { id: "2", title: "bash" },
  ])
  readonly active = signal("1")
  close(id: string): void {
    this.tabs.update((t) => t.filter((x) => x.id !== id))
  }
}
