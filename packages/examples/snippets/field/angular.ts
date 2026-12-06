import { Component } from "@angular/core"
import { LoccalFieldComponent, LoccalFieldDescriptionComponent, LoccalFieldLabelComponent, LoccalInputComponent } from "@loccal/angular"

@Component({
  selector: "app-field-demo",
  imports: [LoccalFieldComponent, LoccalFieldDescriptionComponent, LoccalFieldLabelComponent, LoccalInputComponent],
  template: `
    <loccal-field>
      <loccal-field-label>Nome</loccal-field-label>
      <loccal-input name="nome"></loccal-input>
      <loccal-field-description>Como aparece no perfil.</loccal-field-description>
    </loccal-field>
  `,
})
export class FieldDemo {}
