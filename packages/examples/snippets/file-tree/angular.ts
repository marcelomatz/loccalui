import { Component } from "@angular/core"
import { LoccalFileTreeComponent, type LoccalFileNode } from "@loccal/angular"

@Component({
  selector: "app-file-tree-demo",
  imports: [LoccalFileTreeComponent],
  template: `
    <loccal-file-tree [nodes]="nodes" [expanded]="['src']" aria-label="Arquivos" (open)="abrir($event)" />
  `,
})
export class FileTreeDemo {
  nodes: LoccalFileNode[] = [
    { path: "src", name: "src", isDir: true, children: [{ path: "src/main.ts", name: "main.ts", isDir: false, sizeLabel: "2 KB", gitStatus: "modified" }, { path: "src/app.css", name: "app.css", isDir: false }] },
    { path: "node_modules", name: "node_modules", isDir: true },
    { path: "README.md", name: "README.md", isDir: false },
  ]
  abrir(node: LoccalFileNode) {
    console.log("abrir", node.path)
  }
}
