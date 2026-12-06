import { Component, signal } from "@angular/core"
import { LoccalButtonComponent, LoccalDrawerComponent } from "@loccal/angular"

@Component({
  selector: "app-drawer-demo",
  imports: [LoccalButtonComponent, LoccalDrawerComponent],
  template: `
    <loccal-drawer side="bottom" [open]="open()" (openChange)="open.set($event)">
      <loccal-button data-part="trigger" variant="outline">Abrir</loccal-button>
      <div data-part="content">
        <h2 data-part="title">Detalhes</h2>
        <p data-part="description">Gaveta inferior com o mesmo foco e teclado.</p>
        <button data-part="close"></button>
      </div>
    </loccal-drawer>
  `,
})
export class DrawerDemo {
  readonly open = signal(false)
}
