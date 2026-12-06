import { Component } from "@angular/core"
import { LoccalAlertComponent, LoccalAlertDescriptionComponent, LoccalAlertTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-alert-demo",
  imports: [LoccalAlertComponent, LoccalAlertDescriptionComponent, LoccalAlertTitleComponent],
  template: `
    <loccal-alert variant="destructive">
      <loccal-alert-title>Falha ao salvar</loccal-alert-title>
      <loccal-alert-description>Tente novamente em instantes.</loccal-alert-description>
    </loccal-alert>
  `,
})
export class AlertDemo {}
