import { Component } from "@angular/core"
import { LoccalLogPanelComponent, LoccalLogPanelLevelComponent, LoccalLogPanelLineComponent, LoccalLogPanelLinesComponent, LoccalLogPanelMessageComponent, LoccalLogPanelTimeComponent } from "@loccal/angular"

@Component({
  selector: "app-log-panel-demo",
  imports: [LoccalLogPanelComponent, LoccalLogPanelLevelComponent, LoccalLogPanelLineComponent, LoccalLogPanelLinesComponent, LoccalLogPanelMessageComponent, LoccalLogPanelTimeComponent],
  template: `
    <loccal-log-panel>
      <loccal-log-panel-lines>
        <loccal-log-panel-line state="info"><loccal-log-panel-time>12:00:01</loccal-log-panel-time><loccal-log-panel-level>INF</loccal-log-panel-level><loccal-log-panel-message>servidor iniciado</loccal-log-panel-message></loccal-log-panel-line>
        <loccal-log-panel-line state="error"><loccal-log-panel-time>12:00:02</loccal-log-panel-time><loccal-log-panel-level>ERR</loccal-log-panel-level><loccal-log-panel-message>falha ao conectar</loccal-log-panel-message></loccal-log-panel-line>
      </loccal-log-panel-lines>
    </loccal-log-panel>
  `,
})
export class LogPanelDemo {}
