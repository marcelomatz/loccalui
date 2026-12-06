import { Component } from "@angular/core"
import { LoccalBadgeComponent } from "@loccal/angular"

@Component({
  selector: "app-badge-demo",
  imports: [LoccalBadgeComponent],
  template: `
    <loccal-badge>Novo</loccal-badge>
    <loccal-badge variant="outline">Beta</loccal-badge>
    <loccal-badge variant="success">Ativo</loccal-badge>
  `,
})
export class BadgeDemo {}
