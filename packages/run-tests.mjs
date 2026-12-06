// Executa os testes de todos os pacotes: nucleo (node:test), adaptadores e exemplos (vitest) e o typecheck/AOT do Angular.
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"
import path from "node:path"

const here = path.dirname(fileURLToPath(import.meta.url))
const steps = [
  ["core (node:test)", process.execPath, ["--test", "test/*.test.ts"], path.join(here, "core")],
  ["adaptadores e exemplos (vitest)", process.execPath, [path.join(here, "node_modules/vitest/vitest.mjs"), "run"], here],
  ["exemplos: build Vite (html, react, vue, svelte)", process.execPath, [path.join(here, "examples/build-all.mjs")], here],
  ["angular: build parcial (ngc)", process.execPath, [path.join(here, "angular/node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js"), "-p", "tsconfig.build.json"], path.join(here, "angular")],
  ["angular: exemplo AOT com strictTemplates", process.execPath, [path.join(here, "angular/node_modules/@angular/compiler-cli/bundles/src/bin/ngc.js"), "-p", "../examples/angular/tsconfig.json"], path.join(here, "angular")],
]
let failed = 0
for (const [name, cmd, args, cwd] of steps) {
  console.log(`\n== ${name}`)
  const r = spawnSync(cmd, args, { cwd, stdio: "inherit" })
  if (r.status !== 0) {
    failed++
    console.error(`FALHOU: ${name}`)
  }
}
process.exit(failed ? 1 : 0)
