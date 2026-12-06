import { Component } from "@angular/core"
import { LoccalInputOtpComponent } from "@loccal/angular"

@Component({
  selector: "app-input-otp-demo",
  imports: [LoccalInputOtpComponent],
  template: `
    <loccal-input-otp [length]="6" [groups]="[3, 3]" aria-label="Codigo de verificacao" />
  `,
})
export class InputOtpDemo {}
