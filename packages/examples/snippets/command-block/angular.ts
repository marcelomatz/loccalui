import { Component } from "@angular/core"
import { LoccalCommandBlockComponent, LoccalCommandBlockCommandComponent, LoccalCommandBlockHeaderComponent, LoccalCommandBlockOutputComponent, LoccalCommandBlockPromptComponent, LoccalCommandBlockStatusComponent } from "@loccal/angular"

@Component({
  selector: "app-command-block-demo",
  imports: [LoccalCommandBlockComponent, LoccalCommandBlockCommandComponent, LoccalCommandBlockHeaderComponent, LoccalCommandBlockOutputComponent, LoccalCommandBlockPromptComponent, LoccalCommandBlockStatusComponent],
  template: `
    <loccal-command-block>
      <loccal-command-block-header><loccal-command-block-prompt>$</loccal-command-block-prompt><loccal-command-block-command>npm test</loccal-command-block-command><loccal-command-block-status state="success">0</loccal-command-block-status></loccal-command-block-header>
      <loccal-command-block-output>66 testes passaram</loccal-command-block-output>
    </loccal-command-block>
  `,
})
export class CommandBlockDemo {}
