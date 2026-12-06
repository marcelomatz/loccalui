import { Component } from "@angular/core"
import { LoccalCommandComponent } from "@loccal/angular"

@Component({
  selector: "app-command-demo",
  imports: [LoccalCommandComponent],
  template: `
    <loccal-command [items]="items" aria-label="Comandos" placeholder="Buscar comando" />
  `,
})
export class CommandDemo {
  items = [{ id: "open", label: "Abrir arquivo", group: "Arquivo" }, { id: "save", label: "Salvar tudo", group: "Arquivo" }, { id: "theme", label: "Alternar tema" }]
}
