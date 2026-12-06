import { Component } from "@angular/core"
import { LoccalKbdComponent } from "@loccal/angular"

@Component({
  selector: "app-kbd-demo",
  imports: [LoccalKbdComponent],
  template: `
    <loccal-kbd>Ctrl</loccal-kbd> + <loccal-kbd>K</loccal-kbd>
  `,
})
export class KbdDemo {}
