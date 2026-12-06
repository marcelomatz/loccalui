import { Component } from "@angular/core"
import { LoccalDataTableComponent } from "@loccal/angular"

@Component({
  selector: "app-data-table-demo",
  imports: [LoccalDataTableComponent],
  template: `
    <loccal-data-table [rows]="rows" [columns]="columns" selectable caption="Arquivos" (activate)="open($event)" />
  `,
})
export class DataTableDemo {
  columns = [{ key: "name", header: "Nome", sortable: true }, { key: "size", header: "Tamanho", sortable: true, align: "right" as const, mono: true }]
  rows = [{ id: "1", name: "notas.md", size: 1200 }, { id: "2", name: "app.ts", size: 8400 }, { id: "3", name: "leia-me.txt", size: 300 }]
  open(row: unknown) {
    console.log("abrir", row)
  }
}
