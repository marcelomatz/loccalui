import { Component } from "@angular/core"
import { LoccalPaneTreeComponent, LoccalPaneTreePaneComponent, LoccalPaneTreeSplitComponent } from "@loccal/angular"

@Component({
  selector: "app-pane-tree-demo",
  imports: [LoccalPaneTreeComponent, LoccalPaneTreePaneComponent, LoccalPaneTreeSplitComponent],
  template: `
    <loccal-pane-tree style="height: 8rem">
      <loccal-pane-tree-split state="horizontal">
        <loccal-pane-tree-pane>Terminal 1</loccal-pane-tree-pane>
        <loccal-pane-tree-pane>Terminal 2</loccal-pane-tree-pane>
      </loccal-pane-tree-split>
    </loccal-pane-tree>
  `,
})
export class PaneTreeDemo {}
