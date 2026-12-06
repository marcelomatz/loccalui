import { Component } from "@angular/core"
import { LoccalDropzoneComponent } from "@loccal/angular"

@Component({
  selector: "app-dropzone-demo",
  imports: [LoccalDropzoneComponent],
  template: `
    <loccal-dropzone accept=".png,.jpg" [maxSizeMb]="5" />
  `,
})
export class DropzoneDemo {}
