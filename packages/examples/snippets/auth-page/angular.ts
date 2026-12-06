import { Component } from "@angular/core"
import { LoccalAuthPageComponent, LoccalAuthPageCardComponent, LoccalAuthPageDescriptionComponent, LoccalAuthPageTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-auth-page-demo",
  imports: [LoccalAuthPageComponent, LoccalAuthPageCardComponent, LoccalAuthPageDescriptionComponent, LoccalAuthPageTitleComponent],
  template: `
    <loccal-auth-page>
      <loccal-auth-page-card><loccal-auth-page-title>Entrar</loccal-auth-page-title><loccal-auth-page-description>Use seu e-mail.</loccal-auth-page-description></loccal-auth-page-card>
    </loccal-auth-page>
  `,
})
export class AuthPageDemo {}
