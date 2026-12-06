import { Component } from "@angular/core"
import { LoccalLabelComponent } from "@loccal/angular"

@Component({
  selector: "app-label-demo",
  imports: [LoccalLabelComponent],
  template: `
    <loccal-label for="email">E-mail</loccal-label>
  `,
})
export class LabelDemo {}
