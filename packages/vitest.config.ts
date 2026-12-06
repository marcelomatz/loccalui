import { defineConfig } from "vitest/config"
import type { Plugin } from "vite"
import { fileURLToPath } from "node:url"
import vue from "@vitejs/plugin-vue"
import { svelte } from "@sveltejs/vite-plugin-svelte"

const p = (rel: string) => fileURLToPath(new URL(rel, import.meta.url))

// Testes de DOM e dos adaptadores. O nucleo (core/test) usa node --test e nao passa por aqui.
// Exemplos (examples/snippets) importam @angular/* de fora de packages/: resolve a partir do toolchain do pacote angular.
const angularFromToolchain: Plugin = {
  name: "angular-from-toolchain",
  enforce: "pre",
  async resolveId(id, importer, options) {
    if (!id.startsWith("@angular/") || !importer || importer.includes("/packages/angular/")) return null
    return this.resolve(id, p("angular/src/index.ts"), { ...options, skipSelf: true })
  },
}

export default defineConfig({
  plugins: [angularFromToolchain, vue(), svelte({ hot: false })],
  resolve: {
    alias: [
      { find: "@loccal/core/tokens.css", replacement: p("core/src/tokens/tokens.css") },
      { find: /^@loccal\/core$/, replacement: p("core/src/index.ts") },
      { find: /^@loccal\/ui\/wc$/, replacement: p("ui/wc/src/index.ts") },
      { find: /^@loccal\/ui\/wc\/(?!styles\.css)(.+)$/, replacement: p("ui/wc/src/$1.ts") },
      { find: /^@loccal\/angular$/, replacement: p("angular/src/index.ts") },
      { find: /^@loccal\/react$/, replacement: p("react/src/index.ts") },
      { find: /^@loccal\/vue$/, replacement: p("vue/src/index.ts") },
      { find: /^@loccal\/svelte$/, replacement: p("svelte/src/index.ts") },
    ],
    conditions: ["browser"],
    dedupe: ["vue", "svelte"],
  },
  test: {
    environment: "happy-dom",
    include: ["ui/wc/test/**/*.test.ts", "react/test/**/*.test.tsx", "vue/test/**/*.test.ts", "svelte/test/**/*.test.ts", "angular/test/**/*.test.ts", "snippets/**/*.test.ts"],
    globals: false,
  },
})
