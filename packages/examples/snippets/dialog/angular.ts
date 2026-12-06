import { Component, signal } from "@angular/core"
import { LoccalButtonComponent, LoccalDialogComponent } from "@loccal/angular"

@Component({
  selector: "app-dialog-demo",
  imports: [LoccalButtonComponent, LoccalDialogComponent],
  template: `
    <loccal-dialog [open]="open()" (openChange)="open.set($event)">
      <loccal-button data-part="trigger" variant="outline">Abrir</loccal-button>
      <div data-part="content">
        <h2 data-part="title">Confirmar</h2>
        <p data-part="description">Foco preso no dialogo; ESC fecha e devolve o foco.</p>
        <button data-part="close"></button>
      </div>
    </loccal-dialog>
  `,
})
export class DialogDemo {
  readonly open = signal(false)
}
