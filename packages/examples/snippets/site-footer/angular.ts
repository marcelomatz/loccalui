import { Component } from "@angular/core"
import { LoccalSiteFooterComponent, LoccalSiteFooterBrandComponent, LoccalSiteFooterColumnComponent, LoccalSiteFooterColumnsComponent, LoccalSiteFooterLegalComponent, LoccalSiteFooterLinkComponent, LoccalSiteFooterTitleComponent } from "@loccal/angular"

@Component({
  selector: "app-site-footer-demo",
  imports: [LoccalSiteFooterComponent, LoccalSiteFooterBrandComponent, LoccalSiteFooterColumnComponent, LoccalSiteFooterColumnsComponent, LoccalSiteFooterLegalComponent, LoccalSiteFooterLinkComponent, LoccalSiteFooterTitleComponent],
  template: `
    <loccal-site-footer>
      <loccal-site-footer-brand>Loccal UI</loccal-site-footer-brand>
      <loccal-site-footer-columns>
        <loccal-site-footer-column><loccal-site-footer-title>Produto</loccal-site-footer-title><loccal-site-footer-link href="#">Recursos</loccal-site-footer-link></loccal-site-footer-column>
      </loccal-site-footer-columns>
      <loccal-site-footer-legal>2026 Loccal</loccal-site-footer-legal>
    </loccal-site-footer>
  `,
})
export class SiteFooterDemo {}
