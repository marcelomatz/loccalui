import { Component } from "@angular/core"
import { LoccalAppShellComponent, LoccalAppShellContentComponent, LoccalAppShellSidebarComponent, LoccalAppShellTopbarComponent } from "@loccal/angular"

@Component({
  selector: "app-app-shell-demo",
  imports: [LoccalAppShellComponent, LoccalAppShellContentComponent, LoccalAppShellSidebarComponent, LoccalAppShellTopbarComponent],
  template: `
    <loccal-app-shell style="height: 10rem">
      <loccal-app-shell-sidebar>Menu</loccal-app-shell-sidebar>
      <loccal-app-shell-topbar>Painel</loccal-app-shell-topbar>
      <loccal-app-shell-content>Conteudo</loccal-app-shell-content>
    </loccal-app-shell>
  `,
})
export class AppShellDemo {}
