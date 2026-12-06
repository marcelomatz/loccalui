import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalTooltipComponent } from "@loccal/angular"

@Component({
  selector: "app-tooltip-demo",
  imports: [LoccalButtonComponent, LoccalTooltipComponent],
  template: `
    <loccal-tooltip>
      <loccal-button data-part="trigger" variant="outline">Salvar</loccal-button>
      <div data-part="content">
        Salvar arquivo
      </div>
    </loccal-tooltip>
  `,
})
export class TooltipDemo {}
