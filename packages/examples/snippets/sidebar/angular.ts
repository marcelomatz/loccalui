import { Component } from "@angular/core"
import { LoccalSidebarComponent, LoccalSidebarGroupComponent, LoccalSidebarItemComponent, LoccalSidebarLabelComponent } from "@loccal/angular"

@Component({
  selector: "app-sidebar-demo",
  imports: [LoccalSidebarComponent, LoccalSidebarGroupComponent, LoccalSidebarItemComponent, LoccalSidebarLabelComponent],
  template: `
    <loccal-sidebar>
      <loccal-sidebar-group><loccal-sidebar-label>Geral</loccal-sidebar-label><loccal-sidebar-item href="#" state="active">Painel</loccal-sidebar-item><loccal-sidebar-item href="#">Projetos</loccal-sidebar-item></loccal-sidebar-group>
    </loccal-sidebar>
  `,
})
export class SidebarDemo {}
