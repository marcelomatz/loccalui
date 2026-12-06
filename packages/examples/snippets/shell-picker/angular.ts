import { Component } from "@angular/core"
import { LoccalShellPickerComponent } from "@loccal/angular"

@Component({
  selector: "app-shell-picker-demo",
  imports: [LoccalShellPickerComponent],
  template: `
    <loccal-shell-picker [shells]="['/bin/bash', '/bin/zsh']" autoLabel="Automatico" />
  `,
})
export class ShellPickerDemo {}
