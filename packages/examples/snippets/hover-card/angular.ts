import { Component } from "@angular/core"
import { LoccalHoverCardComponent } from "@loccal/angular"

@Component({
  selector: "app-hover-card-demo",
  imports: [LoccalHoverCardComponent],
  template: `
    <loccal-hover-card [openDelay]="200">
      <a data-part="trigger" href="#">@loccal</a>
      <div data-part="content">
        Biblioteca de componentes. Fica aberto com o ponteiro sobre o cartao.
      </div>
    </loccal-hover-card>
  `,
})
export class HoverCardDemo {}
