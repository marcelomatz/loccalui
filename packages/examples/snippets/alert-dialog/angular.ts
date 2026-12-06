import { Component, signal } from "@angular/core"
import { LoccalButtonComponent, LoccalAlertDialogComponent } from "@loccal/angular"

@Component({
  selector: "app-alert-dialog-demo",
  imports: [LoccalButtonComponent, LoccalAlertDialogComponent],
  template: `
    <loccal-alert-dialog [open]="open()" (openChange)="open.set($event)">
      <loccal-button data-part="trigger" variant="outline">Abrir</loccal-button>
      <div data-part="content">
        <h2 data-part="title">Excluir sessão?</h2>
        <p data-part="description">Esta ação não pode ser desfeita.</p>
        <button data-part="close"></button>
      </div>
    </loccal-alert-dialog>
  `,
})
export class AlertDialogDemo {
  readonly open = signal(false)
}
