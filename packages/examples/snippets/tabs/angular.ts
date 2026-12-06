import { Component, signal } from "@angular/core"
import { LoccalTabsComponent } from "@loccal/angular"

@Component({
  selector: "app-tabs-demo",
  imports: [LoccalTabsComponent],
  template: `
    <loccal-tabs [value]="value()" (valueChange)="value.set($event)">
      <div data-part="list">
        <button data-part="tab" data-value="a">Geral</button>
        <button data-part="tab" data-value="b">Aparencia</button>
      </div>
      <div data-part="panel" data-value="a">Painel geral</div>
      <div data-part="panel" data-value="b">Painel de aparencia</div>
    </loccal-tabs>
  `,
})
export class TabsDemo {
  readonly value = signal("a")
}
