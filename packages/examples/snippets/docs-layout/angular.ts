import { Component } from "@angular/core"
import { LoccalDocsLayoutComponent, LoccalDocsLayoutArticleComponent, LoccalDocsLayoutLinkComponent, LoccalDocsLayoutNavComponent, LoccalDocsLayoutTitleComponent, LoccalDocsLayoutTocComponent } from "@loccal/angular"

@Component({
  selector: "app-docs-layout-demo",
  imports: [LoccalDocsLayoutComponent, LoccalDocsLayoutArticleComponent, LoccalDocsLayoutLinkComponent, LoccalDocsLayoutNavComponent, LoccalDocsLayoutTitleComponent, LoccalDocsLayoutTocComponent],
  template: `
    <loccal-docs-layout>
      <loccal-docs-layout-nav><loccal-docs-layout-link href="#a">Introducao</loccal-docs-layout-link></loccal-docs-layout-nav>
      <loccal-docs-layout-article>Artigo</loccal-docs-layout-article>
      <loccal-docs-layout-toc><loccal-docs-layout-title>Nesta pagina</loccal-docs-layout-title><loccal-docs-layout-link href="#a">Introducao</loccal-docs-layout-link></loccal-docs-layout-toc>
    </loccal-docs-layout>
  `,
})
export class DocsLayoutDemo {}
