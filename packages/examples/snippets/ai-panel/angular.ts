import { Component } from "@angular/core"
import { LoccalAiPanelComponent, LoccalAiPanelHeaderComponent, LoccalAiPanelMessageComponent, LoccalAiPanelMessagesComponent } from "@loccal/angular"

@Component({
  selector: "app-ai-panel-demo",
  imports: [LoccalAiPanelComponent, LoccalAiPanelHeaderComponent, LoccalAiPanelMessageComponent, LoccalAiPanelMessagesComponent],
  template: `
    <loccal-ai-panel>
      <loccal-ai-panel-header>Assistente</loccal-ai-panel-header>
      <loccal-ai-panel-messages>
        <loccal-ai-panel-message state="user">Liste os arquivos</loccal-ai-panel-message>
        <loccal-ai-panel-message state="assistant">Encontrei 3 arquivos.</loccal-ai-panel-message>
      </loccal-ai-panel-messages>
    </loccal-ai-panel>
  `,
})
export class AiPanelDemo {}
