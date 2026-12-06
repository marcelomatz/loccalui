import { Component } from "@angular/core"
import { LoccalFeatureGridComponent, LoccalFeatureGridDescriptionComponent, LoccalFeatureGridIconComponent, LoccalFeatureGridItemComponent, LoccalFeatureGridTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-feature-grid-demo",
  imports: [LoccalFeatureGridComponent, LoccalFeatureGridDescriptionComponent, LoccalFeatureGridIconComponent, LoccalFeatureGridItemComponent, LoccalFeatureGridTitleComponent],
  template: `
    <loccal-feature-grid>
      <loccal-feature-grid-item><loccal-feature-grid-icon>*</loccal-feature-grid-icon><loccal-feature-grid-title>Rapido</loccal-feature-grid-title><loccal-feature-grid-description>Sem runtime pesado.</loccal-feature-grid-description></loccal-feature-grid-item>
      <loccal-feature-grid-item><loccal-feature-grid-title>Acessivel</loccal-feature-grid-title><loccal-feature-grid-description>ARIA e teclado.</loccal-feature-grid-description></loccal-feature-grid-item>
    </loccal-feature-grid>
  `,
})
export class FeatureGridDemo {}
