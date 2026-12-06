import { Component } from "@angular/core"
import { LoccalToggleGroupComponent, LoccalToggleGroupItemComponent } from "@loccal/angular"

@Component({
  selector: "app-toggle-group-demo",
  imports: [LoccalToggleGroupComponent, LoccalToggleGroupItemComponent],
  template: `
    <loccal-toggle-group type="single" [value]="['list']">
      <loccal-toggle-group-item value="list">Lista</loccal-toggle-group-item>
      <loccal-toggle-group-item value="grid">Grade</loccal-toggle-group-item>
    </loccal-toggle-group>
  `,
})
export class ToggleGroupDemo {}
