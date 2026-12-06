import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalHeroComponent, LoccalHeroActionsComponent, LoccalHeroBadgeComponent, LoccalHeroDescriptionComponent, LoccalHeroTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-hero-demo",
  imports: [LoccalButtonComponent, LoccalHeroComponent, LoccalHeroActionsComponent, LoccalHeroBadgeComponent, LoccalHeroDescriptionComponent, LoccalHeroTitleComponent],
  template: `
    <loccal-hero>
      <loccal-hero-badge>Novo</loccal-hero-badge>
      <loccal-hero-title>Interfaces densas e acessiveis</loccal-hero-title>
      <loccal-hero-description>Componentes para web e desktop.</loccal-hero-description>
      <loccal-hero-actions><loccal-button>Comecar</loccal-button></loccal-hero-actions>
    </loccal-hero>
  `,
})
export class HeroDemo {}
