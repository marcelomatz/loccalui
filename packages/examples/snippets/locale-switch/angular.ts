import { Component } from "@angular/core"
import { LoccalLocaleSwitchComponent } from "@loccal/angular"

@Component({
  selector: "app-locale-switch-demo",
  imports: [LoccalLocaleSwitchComponent],
  template: `
    <loccal-locale-switch />
  `,
})
export class LocaleSwitchDemo {}
