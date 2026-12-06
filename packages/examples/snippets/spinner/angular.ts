import { Component } from "@angular/core"
import { LoccalSpinnerComponent } from "@loccal/angular"

@Component({
  selector: "app-spinner-demo",
  imports: [LoccalSpinnerComponent],
  template: `
    <loccal-spinner></loccal-spinner>
  `,
})
export class SpinnerDemo {}
