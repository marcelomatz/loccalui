import { Component } from "@angular/core"
import { LoccalToggleComponent } from "@loccal/angular"

@Component({
  selector: "app-toggle-demo",
  imports: [LoccalToggleComponent],
  template: `
    <loccal-toggle variant="outline">Negrito</loccal-toggle>
  `,
})
export class ToggleDemo {}
