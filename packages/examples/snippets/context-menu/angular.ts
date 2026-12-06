import { Component } from "@angular/core"
import { LoccalContextMenuComponent } from "@loccal/angular"

@Component({
  selector: "app-context-menu-demo",
  imports: [LoccalContextMenuComponent],
  template: `
    <loccal-context-menu (selected)="last = $event">
      <div data-part="trigger" tabindex="0" style="padding: 2rem; border: 1px dashed currentColor">Clique com o botao direito aqui</div>
      <div data-part="content">
        <button data-part="item" value="novo">Novo</button>
        <button data-part="item" value="abrir">Abrir</button>
        <button data-part="item" value="sair" data-variant="destructive">Sair</button>
      </div>
    </loccal-context-menu>
  `,
})
export class ContextMenuDemo {
  last = ""
}
