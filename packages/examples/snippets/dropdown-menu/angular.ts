import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalDropdownMenuComponent } from "@loccal/angular"

@Component({
  selector: "app-dropdown-menu-demo",
  imports: [LoccalButtonComponent, LoccalDropdownMenuComponent],
  template: `
    <loccal-dropdown-menu (selected)="last = $event">
      <loccal-button data-part="trigger" variant="outline">Acoes</loccal-button>
      <div data-part="content">
        <button data-part="item" value="novo">Novo</button>
        <button data-part="item" value="abrir">Abrir</button>
        <button data-part="item" value="sair" data-variant="destructive">Sair</button>
      </div>
    </loccal-dropdown-menu>
  `,
})
export class DropdownMenuDemo {
  last = ""
}
