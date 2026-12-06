import { Component, signal } from "@angular/core"
import { LoccalButtonComponent, LoccalSheetComponent } from "@loccal/angular"

@Component({
  selector: "app-sheet-demo",
  imports: [LoccalButtonComponent, LoccalSheetComponent],
  template: `
    <loccal-sheet side="left" [open]="open()" (openChange)="open.set($event)">
      <loccal-button data-part="trigger" variant="outline">Abrir</loccal-button>
      <div data-part="content">
        <h2 data-part="title">Filtros</h2>
        <p data-part="description">Painel lateral: foco preso e ESC fecha.</p>
        <button data-part="close"></button>
      </div>
    </loccal-sheet>
  `,
})
export class SheetDemo {
  readonly open = signal(false)
}
