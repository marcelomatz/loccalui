import { Component } from "@angular/core"
import { LoccalBreadcrumbComponent, LoccalBreadcrumbItemComponent, LoccalBreadcrumbLinkComponent, LoccalBreadcrumbListComponent, LoccalBreadcrumbPageComponent, LoccalBreadcrumbSeparatorComponent } from "@loccal/angular"

@Component({
  selector: "app-breadcrumb-demo",
  imports: [LoccalBreadcrumbComponent, LoccalBreadcrumbItemComponent, LoccalBreadcrumbLinkComponent, LoccalBreadcrumbListComponent, LoccalBreadcrumbPageComponent, LoccalBreadcrumbSeparatorComponent],
  template: `
    <loccal-breadcrumb>
      <loccal-breadcrumb-list>
        <loccal-breadcrumb-item><loccal-breadcrumb-link href="/">Início</loccal-breadcrumb-link></loccal-breadcrumb-item>
        <loccal-breadcrumb-separator></loccal-breadcrumb-separator>
        <loccal-breadcrumb-item><loccal-breadcrumb-page>Configurações</loccal-breadcrumb-page></loccal-breadcrumb-item>
      </loccal-breadcrumb-list>
    </loccal-breadcrumb>
  `,
})
export class BreadcrumbDemo {}
