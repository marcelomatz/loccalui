import { Component } from "@angular/core"
import { LoccalDesktopShellComponent, LoccalDesktopShellBodyComponent, LoccalDesktopShellRibbonComponent, LoccalDesktopShellStatusbarComponent, LoccalDesktopShellTitlebarComponent } from "@loccal/angular"

@Component({
  selector: "app-desktop-shell-demo",
  imports: [LoccalDesktopShellComponent, LoccalDesktopShellBodyComponent, LoccalDesktopShellRibbonComponent, LoccalDesktopShellStatusbarComponent, LoccalDesktopShellTitlebarComponent],
  template: `
    <loccal-desktop-shell style="height: 10rem">
      <loccal-desktop-shell-titlebar>Meu app</loccal-desktop-shell-titlebar>
      <loccal-desktop-shell-ribbon>Arquivo  Editar</loccal-desktop-shell-ribbon>
      <loccal-desktop-shell-body>Corpo</loccal-desktop-shell-body>
      <loccal-desktop-shell-statusbar>pronto</loccal-desktop-shell-statusbar>
    </loccal-desktop-shell>
  `,
})
export class DesktopShellDemo {}
