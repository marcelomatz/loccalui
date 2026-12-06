import { Component } from "@angular/core"
import { LoccalSkeletonComponent } from "@loccal/angular"

@Component({
  selector: "app-skeleton-demo",
  imports: [LoccalSkeletonComponent],
  template: `
    <loccal-skeleton style="height: 1rem; width: 12rem"></loccal-skeleton>
  `,
})
export class SkeletonDemo {}
