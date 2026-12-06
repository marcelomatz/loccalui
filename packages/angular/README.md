# @loccal/angular

Componentes Angular standalone finos sobre os custom elements de `@loccal/ui/wc` (Light DOM). Cobrem os 6 componentes da camada vanilla: `loccal-button`, `loccal-dialog`, `loccal-select`, `loccal-tabs`, `loccal-terminal-tabs` e `loccal-status-bar`.

```ts
import { Component } from "@angular/core"
import { LOCCAL_COMPONENTS } from "@loccal/angular"

@Component({
  selector: "app-root",
  imports: [...LOCCAL_COMPONENTS],
  template: `<loccal-button variant="outline">Salvar</loccal-button>`,
})
export class AppComponent {}
```

- Estilos: `node_modules/@loccal/ui/dist-wc/styles.css` em `styles` do `angular.json`.
- Select recebe opcoes por `[options]`; Dialog, Tabs e Button leem as partes `data-part` projetadas.
- Compilado com `ngc` em modo parcial; o exemplo em `packages/examples/angular` passa em `strictTemplates`.
- Testes: `npm run test:packages` (vitest, TestBed em modo JIT sem zone.js).
- Toolchain proprio (Angular 22 exige TypeScript 6): `npm install --no-package-lock --legacy-peer-deps` nesta pasta.

## Instalacao

```bash
npm install @loccal/angular @loccal/ui
```

Peers: `@angular/core` e `@loccal/ui`.

## Licenca

MIT.
