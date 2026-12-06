import { Component } from "@angular/core"
import { LoccalNumberFieldComponent } from "@loccal/angular"

@Component({
  selector: "app-number-field-demo",
  imports: [LoccalNumberFieldComponent],
  template: `
    <loccal-number-field [value]="8" [min]="0" [max]="64" [step]="2" unit="px" aria-label="Espacamento" />
  `,
})
export class NumberFieldDemo {}
