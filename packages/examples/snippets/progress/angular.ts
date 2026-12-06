import { Component } from "@angular/core"
import { LoccalProgressComponent } from "@loccal/angular"

@Component({
  selector: "app-progress-demo",
  imports: [LoccalProgressComponent],
  template: `
    <loccal-progress [value]="60"></loccal-progress>
  `,
})
export class ProgressDemo {}
