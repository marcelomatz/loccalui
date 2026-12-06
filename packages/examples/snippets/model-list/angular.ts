import { Component } from "@angular/core"
import { LoccalModelListComponent, LoccalModelListItemComponent, LoccalModelListMetaComponent, LoccalModelListNameComponent } from "@loccal/angular"

@Component({
  selector: "app-model-list-demo",
  imports: [LoccalModelListComponent, LoccalModelListItemComponent, LoccalModelListMetaComponent, LoccalModelListNameComponent],
  template: `
    <loccal-model-list>
      <loccal-model-list-item state="selected"><loccal-model-list-name>llama3</loccal-model-list-name><loccal-model-list-meta>4,7 GB</loccal-model-list-meta></loccal-model-list-item>
      <loccal-model-list-item state="available"><loccal-model-list-name>mistral</loccal-model-list-name><loccal-model-list-meta>4,1 GB</loccal-model-list-meta></loccal-model-list-item>
    </loccal-model-list>
  `,
})
export class ModelListDemo {}
