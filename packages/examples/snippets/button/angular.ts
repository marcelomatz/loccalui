import { Component } from "@angular/core"
import { LoccalButtonComponent } from "@loccal/angular"

@Component({
  selector: "app-button-demo",
  imports: [LoccalButtonComponent],
  template: `
    <loccal-button>Salvar</loccal-button>
    <loccal-button variant="outline" size="sm">Cancelar</loccal-button>
    <loccal-button variant="destructive" [loading]="true">Excluindo</loccal-button>
  `,
})
export class ButtonDemo {}
