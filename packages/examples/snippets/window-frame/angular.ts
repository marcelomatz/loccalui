import { Component } from "@angular/core"
import { LoccalWindowFrameComponent, LoccalWindowFrameBodyComponent, LoccalWindowFrameTitleComponent, LoccalWindowFrameTitlebarComponent } from "@loccal/angular"

@Component({
  selector: "app-window-frame-demo",
  imports: [LoccalWindowFrameComponent, LoccalWindowFrameBodyComponent, LoccalWindowFrameTitleComponent, LoccalWindowFrameTitlebarComponent],
  template: `
    <loccal-window-frame>
      <loccal-window-frame-titlebar><loccal-window-frame-title>Terminal</loccal-window-frame-title></loccal-window-frame-titlebar>
      <loccal-window-frame-body>conteúdo</loccal-window-frame-body>
    </loccal-window-frame>
  `,
})
export class WindowFrameDemo {}
