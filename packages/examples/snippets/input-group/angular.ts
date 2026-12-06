import { Component } from "@angular/core"
import { LoccalInputComponent, LoccalInputGroupComponent, LoccalInputGroupAddonComponent } from "@loccal/angular"

@Component({
  selector: "app-input-group-demo",
  imports: [LoccalInputComponent, LoccalInputGroupComponent, LoccalInputGroupAddonComponent],
  template: `
    <loccal-input-group>
      <loccal-input-group-addon>https://</loccal-input-group-addon>
      <loccal-input placeholder="dominio.com"></loccal-input>
    </loccal-input-group>
  `,
})
export class InputGroupDemo {}
