import { Component } from "@angular/core"
import { LoccalHistoryPaletteComponent } from "@loccal/angular"

@Component({
  selector: "app-history-palette-demo",
  imports: [LoccalHistoryPaletteComponent],
  template: `
    <loccal-history-palette [open]="open" [items]="items" (openChange)="open = $event" />
  `,
})
export class HistoryPaletteDemo {
  open = true
  items = [{ id: "1", command: "npm test", execCount: 3, executedMs: Date.now() - 300000 }, { id: "2", command: "git status", executedMs: Date.now() - 7200000 }]
}
