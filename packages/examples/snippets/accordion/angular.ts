import { Component } from "@angular/core"
import { LoccalAccordionComponent, LoccalAccordionContentComponent, LoccalAccordionItemComponent, LoccalAccordionTriggerComponent } from "@loccal/angular"

@Component({
  selector: "app-accordion-demo",
  imports: [LoccalAccordionComponent, LoccalAccordionContentComponent, LoccalAccordionItemComponent, LoccalAccordionTriggerComponent],
  template: `
    <loccal-accordion type="single" [collapsible]="true" [value]="['a']">
      <loccal-accordion-item value="a">
        <loccal-accordion-trigger>Instalação</loccal-accordion-trigger>
        <loccal-accordion-content>Rode npm install.</loccal-accordion-content>
      </loccal-accordion-item>
      <loccal-accordion-item value="b">
        <loccal-accordion-trigger>Uso</loccal-accordion-trigger>
        <loccal-accordion-content>Importe o componente.</loccal-accordion-content>
      </loccal-accordion-item>
    </loccal-accordion>
  `,
})
export class AccordionDemo {}
