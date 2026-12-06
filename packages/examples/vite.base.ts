// Config comum dos exemplos: aliases para o codigo-fonte dos pacotes (sem precisar compilar).
// Os exemplos ficam dentro de packages/ para resolver vue, svelte e react a partir do mesmo node_modules dos pacotes (uma copia so).
import { fileURLToPath } from "node:url"
import type { UserConfig } from "vite"

const p = (rel: string) => fileURLToPath(new URL(rel, import.meta.url)).replace(/\\/g, "/")

export function base(dir: string, extra: UserConfig = {}): UserConfig {
  return {
    root: dir,
    resolve: {
      alias: [
        { find: "@loccal/core/tokens.css", replacement: p("../core/src/tokens/tokens.css") },
        { find: /^@loccal\/core$/, replacement: p("../core/src/index.ts") },
        { find: "@loccal/ui/wc/styles.css", replacement: p("../ui/wc/src/styles/wc.css") },
        { find: /^@loccal\/ui\/wc$/, replacement: p("../ui/wc/src/index.ts") },
        { find: /^@loccal\/react$/, replacement: p("../react/src/index.ts") },
        { find: /^@loccal\/vue$/, replacement: p("../vue/src/index.ts") },
        { find: /^@loccal\/svelte$/, replacement: p("../svelte/src/index.ts") },
      ],
      dedupe: ["vue", "svelte", "react", "react-dom"],
    },
    build: { outDir: "dist", emptyOutDir: true },
    ...extra,
  }
}
