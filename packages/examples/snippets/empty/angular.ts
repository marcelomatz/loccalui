import { Component } from "@angular/core"
import { LoccalEmptyComponent, LoccalEmptyDescriptionComponent, LoccalEmptyHeaderComponent, LoccalEmptyTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-empty-demo",
  imports: [LoccalEmptyComponent, LoccalEmptyDescriptionComponent, LoccalEmptyHeaderComponent, LoccalEmptyTitleComponent],
  template: `
    <loccal-empty>
      <loccal-empty-header>
        <loccal-empty-title>Nada por aqui</loccal-empty-title>
        <loccal-empty-description>Crie o primeiro item.</loccal-empty-description>
      </loccal-empty-header>
    </loccal-empty>
  `,
})
export class EmptyDemo {}
