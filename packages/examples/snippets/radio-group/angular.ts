import { Component } from "@angular/core"
import { LoccalRadioGroupComponent, LoccalRadioGroupItemComponent } from "@loccal/angular"

@Component({
  selector: "app-radio-group-demo",
  imports: [LoccalRadioGroupComponent, LoccalRadioGroupItemComponent],
  template: `
    <loccal-radio-group value="bash">
      <loccal-radio-group-item value="bash">Bash</loccal-radio-group-item>
      <loccal-radio-group-item value="pwsh">PowerShell</loccal-radio-group-item>
      <loccal-radio-group-item value="cmd" disabled>Prompt</loccal-radio-group-item>
    </loccal-radio-group>
  `,
})
export class RadioGroupDemo {}
