import { Component } from "@angular/core"
import { LoccalTableComponent, LoccalTableBodyComponent, LoccalTableCellComponent, LoccalTableHeadComponent, LoccalTableHeaderComponent, LoccalTableRowComponent } from "@loccal/angular"

@Component({
  selector: "app-table-demo",
  imports: [LoccalTableComponent, LoccalTableBodyComponent, LoccalTableCellComponent, LoccalTableHeadComponent, LoccalTableHeaderComponent, LoccalTableRowComponent],
  template: `
    <loccal-table>
      <loccal-table-header>
        <loccal-table-row><loccal-table-head>Nome</loccal-table-head><loccal-table-head>Estado</loccal-table-head></loccal-table-row>
      </loccal-table-header>
      <loccal-table-body>
        <loccal-table-row><loccal-table-cell>bash</loccal-table-cell><loccal-table-cell>ativo</loccal-table-cell></loccal-table-row>
      </loccal-table-body>
    </loccal-table>
  `,
})
export class TableDemo {}
