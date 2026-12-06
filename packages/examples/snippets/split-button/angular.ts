import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalSplitButtonComponent } from "@loccal/angular"

@Component({
  selector: "app-split-button-demo",
  imports: [LoccalButtonComponent, LoccalSplitButtonComponent],
  template: `
    <loccal-split-button>
      <loccal-button>Executar</loccal-button>
      <loccal-button aria-label="Mais opcoes" data-part="trigger">v</loccal-button>
    </loccal-split-button>
  `,
})
export class SplitButtonDemo {}
