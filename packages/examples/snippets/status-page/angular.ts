import { Component } from "@angular/core"
import { LoccalStatusPageComponent, LoccalStatusPageDescriptionComponent, LoccalStatusPageIconComponent, LoccalStatusPageTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-status-page-demo",
  imports: [LoccalStatusPageComponent, LoccalStatusPageDescriptionComponent, LoccalStatusPageIconComponent, LoccalStatusPageTitleComponent],
  template: `
    <loccal-status-page>
      <loccal-status-page-icon>404</loccal-status-page-icon>
      <loccal-status-page-title>Página não encontrada</loccal-status-page-title>
      <loccal-status-page-description>O endereço não existe.</loccal-status-page-description>
    </loccal-status-page>
  `,
})
export class StatusPageDemo {}
