import { Component } from "@angular/core"
import { LoccalSwitchComponent } from "@loccal/angular"

@Component({
  selector: "app-switch-demo",
  imports: [LoccalSwitchComponent],
  template: `
    <loccal-switch name="notificacoes"></loccal-switch>
  `,
})
export class SwitchDemo {}
