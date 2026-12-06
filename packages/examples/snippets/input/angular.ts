import { Component } from "@angular/core"
import { LoccalInputComponent } from "@loccal/angular"

@Component({
  selector: "app-input-demo",
  imports: [LoccalInputComponent],
  template: `
    <loccal-input name="nome" placeholder="Seu nome"></loccal-input>
  `,
})
export class InputDemo {}
