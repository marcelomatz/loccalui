import { Component } from "@angular/core"
import { LoccalButtonComponent, LoccalSonnerComponent, toast } from "@loccal/angular"

@Component({
  selector: "app-sonner-demo",
  imports: [LoccalButtonComponent, LoccalSonnerComponent],
  template: `
    <loccal-toaster position="bottom-right" />
    <loccal-button variant="outline" (click)="save()">Salvar</loccal-button>
  `,
})
export class SonnerDemo {
  save() {
    toast.success("Alteracoes salvas", { description: "Projeto atualizado." })
  }
}
