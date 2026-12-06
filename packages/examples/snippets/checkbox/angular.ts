import { Component } from "@angular/core"
import { LoccalCheckboxComponent } from "@loccal/angular"

@Component({
  selector: "app-checkbox-demo",
  imports: [LoccalCheckboxComponent],
  template: `
    <loccal-checkbox name="aceito"></loccal-checkbox>
    <loccal-checkbox checked="indeterminate"></loccal-checkbox>
  `,
})
export class CheckboxDemo {}
