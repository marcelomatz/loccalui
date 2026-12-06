import { Component } from "@angular/core"
import { LoccalNavigationMenuComponent } from "@loccal/angular"

@Component({
  selector: "app-navigation-menu-demo",
  imports: [LoccalNavigationMenuComponent],
  template: `
    <loccal-navigation-menu [items]="items" aria-label="Principal" />
  `,
})
export class NavigationMenuDemo {
  items = [
    { id: "docs", label: "Docs", links: [{ label: "Inicio", href: "/docs", description: "Primeiros passos" }, { label: "Componentes", href: "/docs/components" }] },
    { id: "blog", label: "Blog", href: "/blog" },
  ]
}
