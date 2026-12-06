import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalPopoverComponent } from "@loccal/angular"

@Component({
  selector: "app-popover-demo",
  imports: [LoccalButtonComponent, LoccalPopoverComponent],
  template: `
    <loccal-popover side="bottom">
      <loccal-button data-part="trigger" variant="outline">Detalhes</loccal-button>
      <div data-part="content">
        <p>Conteudo do popover.</p>
        <input placeholder="Primeiro campo" />
      </div>
    </loccal-popover>
  `,
})
export class PopoverDemo {}
