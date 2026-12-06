import { Component, signal } from "@angular/core"
import { LoccalSelectComponent, type LoccalSelectOption } from "@loccal/angular"

@Component({
  selector: "app-select-demo",
  imports: [LoccalSelectComponent],
  template: `<loccal-select name="shell" placeholder="Shell" [options]="shells" [value]="shell()" (valueChange)="shell.set($event)" />`,
})
export class SelectDemo {
  readonly shell = signal<string | undefined>(undefined)
  readonly shells: LoccalSelectOption[] = [
    { value: "pwsh", label: "PowerShell" },
    { value: "bash", label: "Bash" },
    { value: "zsh", label: "Zsh" },
  ]
}
