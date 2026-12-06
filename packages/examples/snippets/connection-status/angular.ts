import { Component } from "@angular/core"
import { LoccalConnectionStatusComponent } from "@loccal/angular"

@Component({
  selector: "app-connection-status-demo",
  imports: [LoccalConnectionStatusComponent],
  template: `
    <loccal-connection-status variant="connected">Conectado</loccal-connection-status>
  `,
})
export class ConnectionStatusDemo {}
