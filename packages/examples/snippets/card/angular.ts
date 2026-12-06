import { Component } from "@angular/core"
import { LoccalCardComponent, LoccalCardContentComponent, LoccalCardDescriptionComponent, LoccalCardFooterComponent, LoccalCardHeaderComponent, LoccalCardTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-card-demo",
  imports: [LoccalCardComponent, LoccalCardContentComponent, LoccalCardDescriptionComponent, LoccalCardFooterComponent, LoccalCardHeaderComponent, LoccalCardTitleComponent],
  template: `
    <loccal-card>
      <loccal-card-header>
        <loccal-card-title>Plano</loccal-card-title>
        <loccal-card-description>Cobrança mensal</loccal-card-description>
      </loccal-card-header>
      <loccal-card-content>R$ 29,00</loccal-card-content>
      <loccal-card-footer>Renova em 1 de junho</loccal-card-footer>
    </loccal-card>
  `,
})
export class CardDemo {}
