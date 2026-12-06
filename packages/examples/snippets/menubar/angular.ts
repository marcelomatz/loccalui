import { Component } from "@angular/core"
import { LoccalMenubarComponent, LoccalDropdownMenuComponent } from "@loccal/angular"

@Component({
  selector: "app-menubar-demo",
  imports: [LoccalMenubarComponent, LoccalDropdownMenuComponent],
  template: `
    <loccal-menubar>
      <loccal-dropdown-menu>
        <button data-part="trigger">Arquivo</button>
        <div data-part="content"><button data-part="item" value="novo">Novo</button><button data-part="item" value="abrir">Abrir</button></div>
      </loccal-dropdown-menu>
      <loccal-dropdown-menu>
        <button data-part="trigger">Editar</button>
        <div data-part="content"><button data-part="item" value="copiar">Copiar</button></div>
      </loccal-dropdown-menu>
    </loccal-menubar>
  `,
})
export class MenubarDemo {}
