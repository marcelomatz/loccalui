import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalCtaComponent, LoccalCtaActionsComponent, LoccalCtaDescriptionComponent, LoccalCtaTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-cta-demo",
  imports: [LoccalButtonComponent, LoccalCtaComponent, LoccalCtaActionsComponent, LoccalCtaDescriptionComponent, LoccalCtaTitleComponent],
  template: `
    <loccal-cta>
      <loccal-cta-title>Pronto para começar?</loccal-cta-title>
      <loccal-cta-description>Crie sua conta em minutos.</loccal-cta-description>
      <loccal-cta-actions><loccal-button>Criar conta</loccal-button></loccal-cta-actions>
    </loccal-cta>
  `,
})
export class CtaDemo {}
