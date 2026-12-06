import { Component } from "@angular/core"
import { LoccalContainerComponent, LoccalContainerDescriptionComponent, LoccalContainerHeaderComponent, LoccalContainerSectionComponent, LoccalContainerTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-container-demo",
  imports: [LoccalContainerComponent, LoccalContainerDescriptionComponent, LoccalContainerHeaderComponent, LoccalContainerSectionComponent, LoccalContainerTitleComponent],
  template: `
    <loccal-container>
      <loccal-container-header><loccal-container-title>Projetos</loccal-container-title><loccal-container-description>Estrutura base da página.</loccal-container-description></loccal-container-header>
      <loccal-container-section>Conteudo</loccal-container-section>
    </loccal-container>
  `,
})
export class ContainerDemo {}
