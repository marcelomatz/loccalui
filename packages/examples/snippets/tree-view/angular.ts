import { Component } from "@angular/core"
import { LoccalTreeViewComponent } from "@loccal/angular"

@Component({
  selector: "app-tree-view-demo",
  imports: [LoccalTreeViewComponent],
  template: `
    <loccal-tree-view aria-label="Arquivos" [expanded]="['src']" (selectedChange)="selected = $event">
      <div data-part="item" data-id="src">
        <div data-part="row">src</div>
        <div data-part="group">
          <div data-part="item" data-id="app"><div data-part="row">app.ts</div></div>
          <div data-part="item" data-id="util"><div data-part="row">util.ts</div></div>
        </div>
      </div>
      <div data-part="item" data-id="readme"><div data-part="row">README.md</div></div>
    </loccal-tree-view>
  `,
})
export class TreeViewDemo {
  selected = ""
}
