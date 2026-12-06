import { Component } from "@angular/core"
import { LoccalMetricGridComponent, LoccalMetricGridItemComponent } from "@loccal/angular"

@Component({
  selector: "app-metric-grid-demo",
  imports: [LoccalMetricGridComponent, LoccalMetricGridItemComponent],
  template: `
    <loccal-metric-grid>
      <loccal-metric-grid-item>CPU 12%</loccal-metric-grid-item>
      <loccal-metric-grid-item>Memória 3,1 GB</loccal-metric-grid-item>
    </loccal-metric-grid>
  `,
})
export class MetricGridDemo {}
