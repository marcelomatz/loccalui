import { Component } from "@angular/core"
import { LoccalPaginationComponent, LoccalPaginationContentComponent, LoccalPaginationItemComponent, LoccalPaginationLinkComponent, LoccalPaginationNextComponent, LoccalPaginationPreviousComponent } from "@loccal/angular"

@Component({
  selector: "app-pagination-demo",
  imports: [LoccalPaginationComponent, LoccalPaginationContentComponent, LoccalPaginationItemComponent, LoccalPaginationLinkComponent, LoccalPaginationNextComponent, LoccalPaginationPreviousComponent],
  template: `
    <loccal-pagination>
      <loccal-pagination-content>
        <loccal-pagination-item><loccal-pagination-previous href="?p=1">Anterior</loccal-pagination-previous></loccal-pagination-item>
        <loccal-pagination-item><loccal-pagination-link href="?p=2" aria-current="page">2</loccal-pagination-link></loccal-pagination-item>
        <loccal-pagination-item><loccal-pagination-next href="?p=3">Próxima</loccal-pagination-next></loccal-pagination-item>
      </loccal-pagination-content>
    </loccal-pagination>
  `,
})
export class PaginationDemo {}
