import { Component } from "@angular/core"
import { LoccalSeparatorComponent } from "@loccal/angular"

@Component({
  selector: "app-separator-demo",
  imports: [LoccalSeparatorComponent],
  template: `
    <p>Acima</p>
    <loccal-separator></loccal-separator>
    <p>Abaixo</p>
  `,
})
export class SeparatorDemo {}
