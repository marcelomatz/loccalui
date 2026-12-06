import { Component } from "@angular/core"
import { LoccalTextareaComponent } from "@loccal/angular"

@Component({
  selector: "app-textarea-demo",
  imports: [LoccalTextareaComponent],
  template: `
    <loccal-textarea name="nota" placeholder="Escreva uma nota" [rows]="3"></loccal-textarea>
  `,
})
export class TextareaDemo {}
