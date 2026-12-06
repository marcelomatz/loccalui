import { Component } from "@angular/core"
import { LoccalCalendarComponent } from "@loccal/angular"

@Component({
  selector: "app-calendar-demo",
  imports: [LoccalCalendarComponent],
  template: `
    <loccal-calendar mode="single" value="2026-12-05" aria-label="Escolha uma data" (valueChange)="date = $event" />
  `,
})
export class CalendarDemo {
  date: unknown = null
}
