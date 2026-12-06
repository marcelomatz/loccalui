import { Component } from "@angular/core"
import { LoccalCollapsibleComponent, LoccalCollapsibleContentComponent, LoccalCollapsibleTriggerComponent } from "@loccal/angular"

@Component({
  selector: "app-collapsible-demo",
  imports: [LoccalCollapsibleComponent, LoccalCollapsibleContentComponent, LoccalCollapsibleTriggerComponent],
  template: `
    <loccal-collapsible>
      <loccal-collapsible-trigger>Mais detalhes</loccal-collapsible-trigger>
      <loccal-collapsible-content>Texto escondido até abrir.</loccal-collapsible-content>
    </loccal-collapsible>
  `,
})
export class CollapsibleDemo {}
