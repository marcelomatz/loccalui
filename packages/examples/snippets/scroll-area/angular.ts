import { Component } from "@angular/core"
import { LoccalScrollAreaComponent } from "@loccal/angular"

@Component({
  selector: "app-scroll-area-demo",
  imports: [LoccalScrollAreaComponent],
  template: `
    <loccal-scroll-area style="height: 6rem">
      <p>Linha 1</p><p>Linha 2</p><p>Linha 3</p><p>Linha 4</p><p>Linha 5</p>
    </loccal-scroll-area>
  `,
})
export class ScrollAreaDemo {}
