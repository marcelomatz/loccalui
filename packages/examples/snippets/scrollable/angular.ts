import { Component } from "@angular/core"
import { LoccalScrollableComponent } from "@loccal/angular"

@Component({
  selector: "app-scrollable-demo",
  imports: [LoccalScrollableComponent],
  template: `
    <loccal-scrollable aria-label="Registro" variant="thin" style="max-height: 6rem">
      <p>Linha 1</p><p>Linha 2</p><p>Linha 3</p><p>Linha 4</p><p>Linha 5</p>
    </loccal-scrollable>
  `,
})
export class ScrollableDemo {}
