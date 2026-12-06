import { Component } from "@angular/core"
import { LoccalSiteHeaderComponent, LoccalSiteHeaderActionsComponent, LoccalSiteHeaderBrandComponent, LoccalSiteHeaderLinkComponent, LoccalSiteHeaderNavComponent } from "@loccal/angular"

@Component({
  selector: "app-site-header-demo",
  imports: [LoccalSiteHeaderComponent, LoccalSiteHeaderActionsComponent, LoccalSiteHeaderBrandComponent, LoccalSiteHeaderLinkComponent, LoccalSiteHeaderNavComponent],
  template: `
    <loccal-site-header>
      <loccal-site-header-brand>Loccal UI</loccal-site-header-brand>
      <loccal-site-header-nav><loccal-site-header-link href="#">Docs</loccal-site-header-link></loccal-site-header-nav>
      <loccal-site-header-actions>Entrar</loccal-site-header-actions>
    </loccal-site-header>
  `,
})
export class SiteHeaderDemo {}
