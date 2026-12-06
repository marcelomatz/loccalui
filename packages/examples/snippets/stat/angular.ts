import { Component } from "@angular/core"
import { LoccalStatComponent, LoccalStatHintComponent, LoccalStatLabelComponent, LoccalStatValueComponent } from "@loccal/angular"

@Component({
  selector: "app-stat-demo",
  imports: [LoccalStatComponent, LoccalStatHintComponent, LoccalStatLabelComponent, LoccalStatValueComponent],
  template: `
    <loccal-stat>
      <loccal-stat-label>Sessões</loccal-stat-label>
      <loccal-stat-value>1.284</loccal-stat-value>
      <loccal-stat-hint>nas últimas 24 h</loccal-stat-hint>
    </loccal-stat>
  `,
})
export class StatDemo {}
