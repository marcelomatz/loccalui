import { Component } from "@angular/core"
import { LoccalResizableComponent } from "@loccal/angular"

@Component({
  selector: "app-resizable-demo",
  imports: [LoccalResizableComponent],
  template: `
    <loccal-resizable [sizes]="[30, 70]" style="height: 8rem">
      <div data-part="panel">Lateral</div>
      <div data-part="panel">Conteudo</div>
    </loccal-resizable>
  `,
})
export class ResizableDemo {}
