import { Component } from "@angular/core"
import { LoccalStatusBarComponent, type LoccalStatusItem } from "@loccal/angular"

@Component({
  selector: "app-status-bar-demo",
  imports: [LoccalStatusBarComponent],
  template: `<loccal-status-bar [items]="items" />`,
})
export class StatusBarDemo {
  readonly items: LoccalStatusItem[] = [
    { id: "git", label: "git", value: "main" },
    { id: "cols", label: "cols", value: 120, align: "end" },
  ]
}
