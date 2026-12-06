import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalButtonGroupComponent } from "@loccal/angular"

@Component({
  selector: "app-button-group-demo",
  imports: [LoccalButtonComponent, LoccalButtonGroupComponent],
  template: `
    <loccal-button-group>
      <loccal-button variant="outline">Anterior</loccal-button>
      <loccal-button variant="outline">Próximo</loccal-button>
    </loccal-button-group>
  `,
})
export class ButtonGroupDemo {}
