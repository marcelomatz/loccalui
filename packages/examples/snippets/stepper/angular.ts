import { Component } from "@angular/core"
import { LoccalStepperComponent, LoccalStepperIndicatorComponent, LoccalStepperItemComponent, LoccalStepperTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-stepper-demo",
  imports: [LoccalStepperComponent, LoccalStepperIndicatorComponent, LoccalStepperItemComponent, LoccalStepperTitleComponent],
  template: `
    <loccal-stepper>
      <loccal-stepper-item state="complete"><loccal-stepper-indicator>1</loccal-stepper-indicator><loccal-stepper-title>Conta</loccal-stepper-title></loccal-stepper-item>
      <loccal-stepper-item state="current"><loccal-stepper-indicator>2</loccal-stepper-indicator><loccal-stepper-title>Plano</loccal-stepper-title></loccal-stepper-item>
      <loccal-stepper-item><loccal-stepper-indicator>3</loccal-stepper-indicator><loccal-stepper-title>Revisão</loccal-stepper-title></loccal-stepper-item>
    </loccal-stepper>
  `,
})
export class StepperDemo {}
