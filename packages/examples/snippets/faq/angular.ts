import { Component } from "@angular/core"
import { LoccalFaqComponent, LoccalFaqAnswerComponent, LoccalFaqItemComponent, LoccalFaqQuestionComponent } from "@loccal/angular"

@Component({
  selector: "app-faq-demo",
  imports: [LoccalFaqComponent, LoccalFaqAnswerComponent, LoccalFaqItemComponent, LoccalFaqQuestionComponent],
  template: `
    <loccal-faq>
      <loccal-faq-item><loccal-faq-question>Funciona sem JavaScript?</loccal-faq-question><loccal-faq-answer>Sim: usa details e summary nativos.</loccal-faq-answer></loccal-faq-item>
      <loccal-faq-item><loccal-faq-question>Posso trocar o tema?</loccal-faq-question><loccal-faq-answer>Sim, por variaveis CSS.</loccal-faq-answer></loccal-faq-item>
    </loccal-faq>
  `,
})
export class FaqDemo {}
