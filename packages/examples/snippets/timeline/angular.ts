import { Component } from "@angular/core"
import { LoccalTimelineComponent, LoccalTimelineContentComponent, LoccalTimelineDescriptionComponent, LoccalTimelineItemComponent, LoccalTimelineMarkerComponent, LoccalTimelineTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-timeline-demo",
  imports: [LoccalTimelineComponent, LoccalTimelineContentComponent, LoccalTimelineDescriptionComponent, LoccalTimelineItemComponent, LoccalTimelineMarkerComponent, LoccalTimelineTitleComponent],
  template: `
    <loccal-timeline>
      <loccal-timeline-item>
        <loccal-timeline-marker></loccal-timeline-marker>
        <loccal-timeline-content><loccal-timeline-title>Build concluído</loccal-timeline-title><loccal-timeline-description>Sem erros.</loccal-timeline-description></loccal-timeline-content>
      </loccal-timeline-item>
    </loccal-timeline>
  `,
})
export class TimelineDemo {}
